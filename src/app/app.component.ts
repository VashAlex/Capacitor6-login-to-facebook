import { Component } from '@angular/core';
import { initializeApp } from 'firebase/app';

// TODO: Replace with your own Firebase project configuration
// TODO: Fill in GoogleService-Info.plist file in ios directory from Firebase project
const firebaseConfig = {
  apiKey: "your-api-key",
  projectId: "your-project-id",
  appId: "your-app-id"
};

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    initializeApp(firebaseConfig);
  }
}
