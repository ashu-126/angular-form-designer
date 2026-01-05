import { Component, OnInit } from '@angular/core';
import { DesignerControl } from 'src/app/models/designer-control.model';
import { FormDesignerService } from 'src/app/services/form-designer.service';

@Component({
  selector: 'app-design-canvas',
  templateUrl: './design-canvas.component.html',
  styleUrls: ['./design-canvas.component.scss']
})
export class DesignCanvasComponent implements OnInit {

  controlsOnCanvas: DesignerControl[] = [];
  isDraggingOver = false;
  selectedControlId: string | null = null;
  
  // For reordering
  draggedControlIndex: number | null = null;
  dragOverIndex: number | null = null;

  constructor(private designer: FormDesignerService) { }

  ngOnInit(): void {
    // Subscribe to control updates from property editor
    this.designer.selectedControl$.subscribe(control => {
      if (control) {
        // Update the control in the canvas array
        const index = this.controlsOnCanvas.findIndex(c => c.id === control.id);
        if (index !== -1) {
          this.controlsOnCanvas[index] = { ...control };
        }
      }
    });
  }

  // Drop from palette
  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer!.dropEffect = 'copy';
    this.isDraggingOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDraggingOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    
    this.isDraggingOver = false;
    
    const data = event.dataTransfer?.getData('application/json');
    
    if (data) {
      try {
        const paletteControl = JSON.parse(data);
        
        const control: DesignerControl = {
          id: this.generateFiveDigitNumber().toString(),
          type: paletteControl.type,
          label: paletteControl.label,
          value: '',
          placeholder: `Enter ${paletteControl.label}`,
          required: false,
          disabled: false,
          options: paletteControl.type === 'select' || paletteControl.type === 'radio' 
            ? ['Option 1', 'Option 2', 'Option 3'] 
            : [],
          styles: {
            width: '100%',
            fontSize: '14px',
            padding: '8px',
            borderRadius: '4px'
          },
          validation: {}
        };
        
        this.controlsOnCanvas.push(control);
        
        // Auto-select the newly added control
        this.select(control);
        
      } catch (error) {
        console.error('Error parsing dropped data:', error);
      }
    }
  }

  // Reordering controls within canvas
  onControlDragStart(event: DragEvent, index: number) {
    this.draggedControlIndex = index;
    event.dataTransfer!.effectAllowed = 'move';
    event.dataTransfer!.setData('text/html', ''); // Required for Firefox
    
    const target = event.target as HTMLElement;
    target.style.opacity = '0.4';
  }

  onControlDragEnd(event: DragEvent) {
    const target = event.target as HTMLElement;
    target.style.opacity = '1';
    
    this.draggedControlIndex = null;
    this.dragOverIndex = null;
  }

  onControlDragOver(event: DragEvent, index: number) {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.draggedControlIndex === null) {
      return; // This is a drop from palette, not reordering
    }
    
    event.dataTransfer!.dropEffect = 'move';
    this.dragOverIndex = index;
  }

  onControlDragEnter(event: DragEvent, index: number) {
    event.preventDefault();
    if (this.draggedControlIndex !== null && this.draggedControlIndex !== index) {
      this.dragOverIndex = index;
    }
  }

  onControlDragLeave(event: DragEvent, index: number) {
    if (this.dragOverIndex === index) {
      this.dragOverIndex = null;
    }
  }

  onControlDrop(event: DragEvent, dropIndex: number) {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.draggedControlIndex === null || this.draggedControlIndex === dropIndex) {
      return;
    }
    
    // Reorder the array
    const draggedControl = this.controlsOnCanvas[this.draggedControlIndex];
    
    // Remove from old position
    this.controlsOnCanvas.splice(this.draggedControlIndex, 1);
    
    // Insert at new position
    // Adjust the drop index if we removed an item before it
    const newIndex = this.draggedControlIndex < dropIndex ? dropIndex - 1 : dropIndex;
    this.controlsOnCanvas.splice(newIndex, 0, draggedControl);
    
    this.draggedControlIndex = null;
    this.dragOverIndex = null;
  }

  select(control: DesignerControl, event?: MouseEvent) {
    if (event) {
      event.stopPropagation();
    }
    this.selectedControlId = control.id;
    this.designer.select(control);
  }

  removeControl(control: DesignerControl, event: MouseEvent) {
    event.stopPropagation();
    const index = this.controlsOnCanvas.indexOf(control);
    if (index > -1) {
      this.controlsOnCanvas.splice(index, 1);
      
      // Clear selection if the removed control was selected
      if (this.selectedControlId === control.id) {
        this.selectedControlId = null;
        this.designer.clearSelection();
      }
    }
  }

  onCanvasClick() {
    // Deselect when clicking on empty canvas area
    this.selectedControlId = null;
    this.designer.clearSelection();
  }

  generateFiveDigitNumber(): number {
    return Math.floor(10000 + Math.random() * 90000);
  }
}