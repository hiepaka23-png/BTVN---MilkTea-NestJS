import { Component, inject, signal } from '@angular/core';
import { DrinkService } from '../drink-service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { form, FormField, submit, maxLength, minLength, required, email, min, max } from '@angular/forms/signals';
import { DrinkModel } from '../models';
import { BreakpointObserver } from '@angular/cdk/layout'
import { MatSnackBarModule, MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-drink',
  imports: [ReactiveFormsModule, FormsModule, RouterLink, MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule, FormField, MatSnackBarModule],
  templateUrl: './add-drink.html',
  styleUrl: './add-drink.css',
})
export class AddDrink {
  private readonly snackBar = inject(MatSnackBar);
  private readonly drinkService = inject(DrinkService);
  private readonly router = inject(Router);
  protected readonly drinkModel = signal({
    name: '',
    description: '',
    giaCoBan: 0,
    authorEmail: '',
  })
  protected readonly drinkForm = form(this.drinkModel, (path) => {
    required(path.name, { message: 'Tên trà sữa không được để trống' });
    minLength(path.name, 3, { message: 'Tên trà sữa phải có ít nhất 3 ký tự' });
    required(path.description, { message: 'Mô tả không được để trống' });
    minLength(path.description, 10, { message: 'Mô tả phải có ít nhất 10 ký tự' });
    required(path.giaCoBan, { message: 'Giá cơ bản không được để trống' });
    min(path.giaCoBan, 1000, { message: 'Giá cơ bản phải lớn hơn 1000' });
    max(path.giaCoBan, 200000, { message: 'Giá cơ bản không được vượt quá 200000' });
    required(path.authorEmail, { message: 'Email không được để trống' });
    email(path.authorEmail, { message: 'Email phải đúng định dạng' });
  });
  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const ok = await submit(this.drinkForm, async () => {
      const { name, description, giaCoBan, authorEmail } = this.drinkModel();
      const newDrink: DrinkModel = {
        id: this.nextId(),
        name,
        description,
        giaCoBan,
        authorEmail,
        isPopular: false,
        toppings: [],
        imgUrl: 'https://media.kinhtetieudung.vn/images/2025/03/20/33-1742458668-ef7cd3b3-7c1f-4841-a9f4-c44b64b72109-e34e86a1.jpg?w=600',
      }
      this.drinkService.addDrink(newDrink);
    });
    if (ok) {
      this.snackBar.open('Đã thêm món thành công', 'Đóng', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });
      this.drinkForm().reset();
      this.drinkModel.set({
        name: '',
        description: '',
        giaCoBan: 0,
        authorEmail: ''
      });
    }

  }
  private nextId(): number {
    const drinks = this.drinkService.drinks();
    if (!drinks || drinks.length === 0) return 1;
    const ids = drinks.map((drink) => drink.id);
    return Math.max(...ids) + 1;
  }
  private breakpoint = inject(BreakpointObserver);
  protected readonly isMobile = signal(false);
  constructor() {
    this.breakpoint
      .observe('(max-width: 768px)')
      .subscribe(result => {
        this.isMobile.set(result.matches);
      });
  }
}

