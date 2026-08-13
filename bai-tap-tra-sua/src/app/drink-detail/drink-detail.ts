import { Component, computed, input, signal, inject } from '@angular/core';
import { DrinkModel } from '../models';
import { toSignal } from '@angular/core/rxjs-interop';
import { DrinkService } from '../drink-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
@Component({
  selector: 'app-drink-detail',
  imports: [RouterLink, DecimalPipe,MatIconModule,MatButtonModule],
  templateUrl: './drink-detail.html',
  styleUrl: './drink-detail.css',
})
export class DrinkDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly drinkService = inject(DrinkService);
  private readonly params = toSignal(this.route.paramMap);

  protected readonly selectedDrink = computed(() => {
    const id = Number(this.params()?.get('id'));
    return this.drinkService.getDrinkById(id);
  });


  protected readonly demSoLy = signal<number>(1);
  // public readonly drink = input.required<DrinkModel>();
  protected readonly tongTien = computed(() => {
    const drink = this.selectedDrink();
    if (!drink) {
      return 0;
    }
    return drink.giaCoBan * this.demSoLy()
  })
  protected readonly toppingCanDung = computed(() => {
    const drink = this.selectedDrink();
    if (!drink) {
      return [];
    }
    return drink.toppings.map(topping => ({
      name: topping.name,
      quantity: topping.quantity * this.demSoLy(),
      unit: topping.unit,
    }))
  })
  protected tangSoLy(): void {
    this.demSoLy.update((n) => n + 1);
  }
  protected giamSoLy(): void {
    this.demSoLy.update((n) => n > 1 ? n - 1 : 1);
  }
  protected tongTienSauGiamGia = computed(() => {
    let tienGoc = this.tongTien();
    if (this.demSoLy() >= 5) {
      tienGoc *= 0.9;
    }
    return tienGoc;
  });
  protected readonly tongSoTopping = computed(() => {
    return this.toppingCanDung().reduce((total: number, topping) => {
      return total += topping.quantity;
    }, 0)
  })
}