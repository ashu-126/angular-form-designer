import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DragDropModule } from '@angular/cdk/drag-drop'
import { AppComponent } from './app.component';
import { ControlPaletteComponent } from './components/control-palette/control-palette.component';
import { DesignCanvasComponent } from './components/design-canvas/design-canvas.component';
import { DynamicControlComponent } from './components/dynamic-control/dynamic-control.component';
import { PropertyEditorComponent } from './components/property-editor/property-editor.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    ControlPaletteComponent,
    DesignCanvasComponent,
    DynamicControlComponent,
    PropertyEditorComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    DragDropModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
