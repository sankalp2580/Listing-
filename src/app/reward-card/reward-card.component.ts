import { Component, Input } from '@angular/core';
import { Reward } from '../models/reward.model';

@Component({
  selector: 'app-reward-card',
  templateUrl: './reward-card.component.html',
  styleUrls: ['./reward-card.component.scss'],
})
export class RewardCardComponent {
  @Input() reward!: Reward;

  placeholder = 'https://via.placeholder.com/320x200?text=No+Image';

  getImageUrl(): string {
    if (
      this.reward?.display_img_url &&
      this.reward.display_img_url.trim().length
    ) {
      return this.reward.display_img_url;
    }
    return this.placeholder;
  }

  isOutOfStock(): boolean {
    return this.reward.quantity === 0;
  }

  isHighDemand(): boolean {
    return (
      this.reward.quantity != null &&
      this.reward.low_quantity != null &&
      this.reward.quantity <= this.reward.low_quantity &&
      this.reward.quantity > 0
    );
  }
}
