import { Component, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Route } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { DrinkService } from '../drink-service';
import { DrinkModel } from '../models';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDeleteDialog } from '../confirm-delete-dialog/confirm-delete-dialog';
import { MatSelectModule } from '@angular/material/select';
@Component({
  selector: 'app-drink-list',
  imports: [
    FormsModule,
    RouterLink,
    DecimalPipe,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSelectModule,
  ],
  templateUrl: './drink-list.html',
  styleUrl: './drink-list.css',
})
export class DrinkList {
  protected readonly loading = signal(true);
  private readonly drinkService = inject(DrinkService);
  protected readonly keyword = signal<string>('');
  protected readonly selectedFilter =
    signal<'all' | 'popular' | 'expensive'>('all');
  protected readonly selectedDrink =
    signal<DrinkModel>(this.drinkService.drinks()[0]);
  protected readonly demSoLy = signal<number>(1);
  private readonly dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);

  showFavoritesOnly = signal(false);
  protected readonly giaMax = computed(() => {
    const drinks = this.drinkService.drinks();

    if (drinks.length === 0) {
      return 0;
    }

    return Math.max(
      ...drinks.map(drink => drink.giaCoBan)
    );
  });
  protected readonly sortType =
    signal<'none' | 'asc' | 'desc'>('none');
  protected readonly filterDrinks = computed(() => {
    const key = this.keyword().trim().toLowerCase();
    const filter = this.selectedFilter();
    const sortType = this.sortType();
    const maxPrice = this.giaMax();

    let result = this.drinkService.drinks().filter(drink => {
      const dungTuKhoa =
        drink.name.toLowerCase().includes(key);

      const dungBoLoc =
        filter === 'all' ||
        (filter === 'popular' && drink.isPopular === true) ||
        (filter === 'expensive' && drink.giaCoBan === maxPrice);

      return dungTuKhoa && dungBoLoc;
    });

    if (sortType === 'asc') {
      result = [...result].sort(
        (a, b) => a.giaCoBan - b.giaCoBan
      );
    }

    if (sortType === 'desc') {
      result = [...result].sort(
        (a, b) => b.giaCoBan - a.giaCoBan
      );
    }

    return result;
  });
  constructor() {
    setTimeout(() => {
      this.loading.set(false);
    }, 1500);
    this.route.queryParamMap.subscribe(params => {
      this.showFavoritesOnly.set(
        params.get('view') === 'favorites'
      );
    });
  }
  displayedDrinks = computed(() => {
    if (this.showFavoritesOnly()) {
      return this.filterDrinks().filter(drink =>
        this.favoriteIds().has(drink.id)
      );
    }

    return this.filterDrinks();
  });
  protected chonDrink(drink: DrinkModel): void {
    this.selectedDrink.set(drink);
  }

  protected xoaDrink(drink: DrinkModel): void {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog);

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.drinkService.deleteDrink(drink.id);
      }
    });
  }
  favoriteIds = signal<Set<number>>(new Set());

  toggleFavorite(id: number): void {
    this.favoriteIds.update(current => {
      const newSet = new Set(current);

      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }

      return newSet;
    });
  }

  isFavorite(id: number): boolean {
    return this.favoriteIds().has(id);
  }

}