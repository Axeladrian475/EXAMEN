import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private xmlUrl = 'perfumes.xml';

  constructor(private http: HttpClient) {}

  getProductos(): Observable<Product[]> {
    return this.http.get(this.xmlUrl, { responseType: 'text' }).pipe(
      map(xmlString => this.parseXmlToProducts(xmlString))
    );
  }

  private parseXmlToProducts(xmlString: string): Product[] {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'application/xml');
    const perfumeNodes = xmlDoc.getElementsByTagName('perfume');
    const products: Product[] = [];

    for (let i = 0; i < perfumeNodes.length; i++) {
      const node = perfumeNodes[i];
      const product: Product = {
        id: parseInt(this.getNodeText(node, 'id'), 10),
        nombre: this.getNodeText(node, 'nombre'),
        precio: parseInt(this.getNodeText(node, 'precio'), 10),
        descripcion: this.getNodeText(node, 'descripcion'), // Con tilde
        imagen: this.getNodeText(node, 'imagen')
      };
      products.push(product);
    }

    return products;
  }

  private getNodeText(parent: Element, tagName: string): string {
    const element = parent.getElementsByTagName(tagName)[0];
    return element ? element.textContent || '' : '';
  }
}