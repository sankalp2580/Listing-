import { Injectable } from '@angular/core';
import { Reward } from '../models/reward.model';
import { SAMPLE_REWARDS } from '../data/sample.data';

@Injectable({
  providedIn: 'root',
})
export class RewardService {
  private items: Reward[] = SAMPLE_REWARDS.slice();

  getAll(): Reward[] {
    // return a copy for safety
    return JSON.parse(JSON.stringify(this.items));
  }
}
