import { Component, OnInit } from '@angular/core';
import { Reward } from '../models/reward.model';
import { RewardService } from '../services/reward.service';

type SortOrder = 'none' | 'a-z' | 'z-a';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrls: ['./listing.component.scss'],
})
export class ListingComponent implements OnInit {
  items: Reward[] = [];
  filteredItems: Reward[] = [];
  searchTerm: string = '';
  sortPanelOpen: boolean = true;
  sortOrder: SortOrder = 'none';
  categories = [
    'All',
    'Electronics',
    'Apparel',
    'Gifts',
    'Stationery',
    'Home',
    'Fitness',
  ];

  categorySelection: Record<string, boolean> = {};

  constructor(private svc: RewardService) {}

  ngOnInit() {
    this.items = this.svc.getAll();
    this.filteredItems = [...this.items];

    this.categories.forEach((c) => (this.categorySelection[c] = false));
  }
  

  toggleSortPanel() {
    this.sortPanelOpen = !this.sortPanelOpen;
  }

  setSort(order: SortOrder) {
    this.sortOrder = order;
    this.applyFilters();
    this.sortPanelOpen = false;
  }

  applyFilters() {
    const term = this.searchTerm.trim().toLowerCase();
    const selectedCategories = this.getSelectedCategories();

    this.filteredItems = this.items.filter((it) => {
      const matchesSearch =
        !term ||
        it.name.toLowerCase().includes(term) ||
        it.description.toLowerCase().includes(term);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes('All') ||
        selectedCategories.some((cat) => it.category === cat);

      return matchesSearch && matchesCategory;
    });

    this.applySort();
  }

  applySort() {
    if (this.sortOrder === 'a-z') {
      this.filteredItems.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortOrder === 'z-a') {
      this.filteredItems.sort((a, b) => b.name.localeCompare(a.name));
    }
  }

  getSelectedCategories(): string[] {
    return Object.keys(this.categorySelection).filter(
      (key) => this.categorySelection[key]
    );
  }

  clearCategory(cat: string) {
    this.categorySelection[cat] = false;
    this.applyFilters();
  }
}
