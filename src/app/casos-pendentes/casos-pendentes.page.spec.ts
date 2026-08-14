import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CasosPendentesPage } from './casos-pendentes.page';

describe('CasosPendentesPage', () => {
  let component: CasosPendentesPage;
  let fixture: ComponentFixture<CasosPendentesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CasosPendentesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
