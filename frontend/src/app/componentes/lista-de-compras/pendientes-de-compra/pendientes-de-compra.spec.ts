import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PendientesDeCompra } from './pendientes-de-compra';

describe('PendientesDeCompra', () => {
  let component: PendientesDeCompra;
  let fixture: ComponentFixture<PendientesDeCompra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendientesDeCompra],
    }).compileComponents();

    fixture = TestBed.createComponent(PendientesDeCompra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
