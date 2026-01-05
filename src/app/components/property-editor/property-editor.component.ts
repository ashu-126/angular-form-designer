import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormDesignerService } from 'src/app/services/form-designer.service';
import { DesignerControl } from 'src/app/models/designer-control.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-property-editor',
  templateUrl: './property-editor.component.html',
  styleUrls: ['./property-editor.component.scss']
})
export class PropertyEditorComponent implements OnInit, OnDestroy {

  selectedControl: DesignerControl | null = null;
  private subscription: Subscription = new Subscription();

  // For managing dynamic options
  newOption: string = '';

  constructor(private designer: FormDesignerService) { }

  ngOnInit(): void {
    // Subscribe to selected control changes
    this.subscription = this.designer.selectedControl$.subscribe(control => {
      this.selectedControl = control ? { ...control } : null;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  updateProperty(property: string, value: any) {
    if (this.selectedControl) {
      (this.selectedControl as any)[property] = value;
      this.designer.updateControl(this.selectedControl);
    }
  }

  updateStyle(styleProperty: string, value: any) {
    if (this.selectedControl) {
      if (!this.selectedControl.styles) {
        this.selectedControl.styles = {};
      }
      
      // Validate width to prevent overflow
      if (styleProperty === 'width' && typeof value === 'string' && value.includes('%')) {
        const percentage = parseFloat(value);
        if (percentage > 100) {
          value = '100%';
          // Optionally show a warning to user
          console.warn('Width capped at 100% to prevent overflow');
        }
      }
      
      (this.selectedControl.styles as any)[styleProperty] = value;
      this.designer.updateControl(this.selectedControl);
    }
  }

  updateValidation(validationProperty: string, value: any) {
    if (this.selectedControl) {
      if (!this.selectedControl.validation) {
        this.selectedControl.validation = {};
      }
      (this.selectedControl.validation as any)[validationProperty] = value;
      this.designer.updateControl(this.selectedControl);
    }
  }

  addOption() {
    if (this.selectedControl && this.newOption.trim()) {
      if (!this.selectedControl.options) {
        this.selectedControl.options = [];
      }
      this.selectedControl.options.push(this.newOption.trim());
      this.newOption = '';
      this.designer.updateControl(this.selectedControl);
    }
  }

  removeOption(index: number) {
    if (this.selectedControl && this.selectedControl.options) {
      this.selectedControl.options.splice(index, 1);
      this.designer.updateControl(this.selectedControl);
    }
  }

  trackByIndex(index: number): number {
    return index;
  }
}