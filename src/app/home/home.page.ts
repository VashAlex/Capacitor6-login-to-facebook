import { Component, OnInit } from '@angular/core';
import { FirebaseAuthentication, GetCurrentUserResult, SignInWithOAuthOptions } from '@capacitor-firebase/authentication';

const FACEBOOK_PERMISSIONS = [
  'email',
  'pages_manage_posts',
  'pages_manage_engagement',
  'pages_manage_ads',
  'pages_manage_metadata',
  'pages_read_engagement',
  'pages_read_user_content',
  'instagram_basic',
  'instagram_content_publish',
  'business_management'
];

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  isLoading = false;

  constructor() {}

  ngOnInit() {}

  async logOutFromFacebook() {
    const currentUserResult: GetCurrentUserResult = await FirebaseAuthentication.getCurrentUser();
    currentUserResult.user && await FirebaseAuthentication.signOut();
  }

  async signInWithFacebook() {
    this.isLoading = true;

    const options: SignInWithOAuthOptions = {
      scopes: FACEBOOK_PERMISSIONS
    };
    await this.logOutFromFacebook(); // Log out from Facebook in any case

    try {
      const result = await FirebaseAuthentication.signInWithFacebook(options);
      console.log('Facebook login successful:', result);
      this.isLoading = false;
    } catch (error) {
      console.error('Facebook login error:', error);
      this.isLoading = false;
    }
  }

}
