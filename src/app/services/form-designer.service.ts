import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DesignerControl } from '../models/designer-control.model';

@Injectable({
  providedIn: 'root'
})
export class FormDesignerService {
  private selectedControlSubject = new BehaviorSubject<DesignerControl | null>(null);
  public selectedControl$: Observable<DesignerControl | null> = this.selectedControlSubject.asObservable();

  constructor() { }

  select(control: DesignerControl | null) {
    this.selectedControlSubject.next(control);
  }

  getSelectedControl(): DesignerControl | null {
    return this.selectedControlSubject.value;
  }

  updateControl(updatedControl: DesignerControl) {
    // Emit the updated control
    this.selectedControlSubject.next(updatedControl);
  }

  clearSelection() {
    this.selectedControlSubject.next(null);
  }
}