import { Routes } from '@angular/router';
import { WeddingInvite } from './templateone/wedding-invite/wedding-invite';
import { Template2 } from './template-2/template-2';
import { Home } from './pages/home/home';
import { BeachWedding } from './templates/beach-wedding/beach-wedding';
import { Templates } from './pages/templates/templates';
import { Contact } from './pages/contact/contact';
import { AcceptableUse } from './pages/acceptable-use/acceptable-use';
import { Cookies } from './pages/cookies/cookies';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { RefundPolicy } from './pages/refund-policy/refund-policy';
import { TermsOfService } from './pages/terms-of-service/terms-of-service';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'templates', component: Templates },
  { path: 'template-1', component: WeddingInvite },
  { path: 'template-2', component: Template2 },
  { path: 'beach-wedding', component: BeachWedding },
  { path: 'contact', component: Contact },
  { path: 'acceptable-use', component: AcceptableUse },
  { path: 'cookies', component: Cookies },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: 'refund-policy', component: RefundPolicy },
  { path: 'terms-of-service', component: TermsOfService },
  { path: '**', redirectTo: '' },
];
