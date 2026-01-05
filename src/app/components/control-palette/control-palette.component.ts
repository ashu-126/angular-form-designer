import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-control-palette',
  templateUrl: './control-palette.component.html',
  styleUrls: ['./control-palette.component.scss']
})
export class ControlPaletteComponent implements OnInit {

  controls = [
    { type: 'textbox', label: 'TextBox' },
    { type: 'textarea', label: 'TextArea' },
    { type: 'number', label: 'Number' },
    { type: 'email', label: 'Email' },
    { type: 'password', label: 'Password' },
    { type: 'checkbox', label: 'Checkbox' },
    { type: 'radio', label: 'Radio' },
    { type: 'select', label: 'Dropdown' },
    { type: 'date', label: 'Date' },
    { type: 'file', label: 'File Upload' },
    { type: 'button', label: 'Button' },
    { type: 'label', label: 'Label' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  // onDragStart(event: DragEvent, control: any) {
  //   event.dataTransfer?.setData('text/plain', JSON.stringify(control));
  // }

  onDragStart(event: DragEvent, control: any) {
    console.log('Drag started:', control);
    // Set the data to be transferred
    event.dataTransfer!.effectAllowed = 'copy';
    event.dataTransfer!.setData('application/json', JSON.stringify(control));
    
    // Optional: Set a custom drag image
    const target = event.target as HTMLElement;
    target.style.opacity = '0.5';
  }

  onDragEnd(event: DragEvent) {
    const target = event.target as HTMLElement;
    target.style.opacity = '1';
  }

}
