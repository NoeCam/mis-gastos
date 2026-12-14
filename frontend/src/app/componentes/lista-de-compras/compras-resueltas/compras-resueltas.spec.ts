import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComprasResueltas } from './compras-resueltas';

describe('ComprasResueltas', () => {
  let component: ComprasResueltas;
  let fixture: ComponentFixture<ComprasResueltas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComprasResueltas],
    }).compileComponents();

    fixture = TestBed.createComponent(ComprasResueltas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
