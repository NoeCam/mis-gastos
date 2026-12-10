import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BarraSuperiorSecundaria } from './barra-superior-secundaria';

describe('BarraSuperiorSecundaria', () => {
  let component: BarraSuperiorSecundaria;
  let fixture: ComponentFixture<BarraSuperiorSecundaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraSuperiorSecundaria],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraSuperiorSecundaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
