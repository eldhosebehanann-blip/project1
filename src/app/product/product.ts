import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  product:any[]=[];

  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef){}

  ngOnInit() {
    this.apiService.getproduct().subscribe((data: any) => {
      this.product = data;
      this.cdr.detectChanges();
    });
  }
}
