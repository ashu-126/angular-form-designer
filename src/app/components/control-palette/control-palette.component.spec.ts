import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlPaletteComponent } from './control-palette.component';

describe('ControlPaletteComponent', () => {
  let component: ControlPaletteComponent;
  let fixture: ComponentFixture<ControlPaletteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ControlPaletteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlPaletteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
