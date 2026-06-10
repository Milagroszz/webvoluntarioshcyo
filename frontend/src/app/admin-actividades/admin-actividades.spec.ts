import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminActividades } from './admin-actividades';

describe('AdminActividades', () => {
  let component: AdminActividades;
  let fixture: ComponentFixture<AdminActividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminActividades],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminActividades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
