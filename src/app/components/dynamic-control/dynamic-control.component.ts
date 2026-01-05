import { Component, Input, OnInit } from '@angular/core';
import { DesignerControl } from 'src/app/models/designer-control.model';

@Component({
  selector: 'app-dynamic-control',
  templateUrl: './dynamic-control.component.html',
  styleUrls: ['./dynamic-control.component.scss']
})
export class DynamicControlComponent implements OnInit {
  @Input() control!: DesignerControl;

  constructor() { }

  ngOnInit(): void {
  }

  // Helper method to get styles as a style object
  getControlStyles() {
    // Parse and constrain width if it's a percentage > 100%
    let width = this.control.styles?.width || '100%';
    
    // If width is a percentage and exceeds 100%, cap it at 100%
    if (typeof width === 'string' && width.includes('%')) {
      const percentage = parseFloat(width);
      if (percentage > 100) {
        width = '100%';
      }
    }
    
    return {
      'width': width,
      'max-width': '100%', // Always constrain to container
      'font-size': this.control.styles?.fontSize || '14px',
      'color': this.control.styles?.color || '#000000',
      'background-color': this.control.styles?.backgroundColor || '#ffffff',
      'padding': this.control.styles?.padding || '8px',
      'margin': this.control.styles?.margin || '0',
      'border-radius': this.control.styles?.borderRadius || '4px',
      'box-sizing': 'border-box'
    };
  }
}