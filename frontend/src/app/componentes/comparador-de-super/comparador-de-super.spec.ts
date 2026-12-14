import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComparadorDeSuper } from './comparador-de-super';

describe('ComparadorDeSuper', () => {
  let component: ComparadorDeSuper;
  let fixture: ComponentFixture<ComparadorDeSuper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComparadorDeSuper],
    }).compileComponents();

    fixture = TestBed.createComponent(ComparadorDeSuper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
