import { Component, OnInit } from '@angular/core';
import { Job, JobService } from '../job.service';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.css']
})
export class JobsComponent implements OnInit {

  keyword = '';
  site = 'indeed';
  jobs: Job[] = [];
  filteredJobs: Job[] = [];
  paginatedJobs: Job[] = [];
  filterSource   = '';
  filterLocation = '';
  filterTitle    = '';
  allSources:   string[] = [];
  allLocations: string[] = [];
  allKeywords:  string[] = [];
  currentPage = 1;
  pageSize = 8;

  constructor(private jobService: JobService) {}

  ngOnInit() {
    this.loadAll();
  }

  search() {
    this.jobService.scrapeJobs(this.site, this.keyword).subscribe(data => {
      this.jobs = data;
      this.clearFilter();
      this.setup();
    });
  }

  loadAll() {
    this.jobService.getAllJobs().subscribe(data => {
      this.jobs = data;
      this.clearFilter();
      this.setup();
    });
  }

  setup() {
    this.allSources = [...new Set(
      this.jobs.map(j => j.source?.trim()).filter(Boolean)
    )].sort() as string[];

    this.allLocations = [...new Set(
      this.jobs.map(j => j.location?.trim()).filter(v => !!v && v !== 'N/A')
    )].sort() as string[];

    this.allKeywords = [...new Set(
      this.jobs.map(j => j.title?.trim()).filter(Boolean)
    )].sort() as string[];

    this.applyFilters();
  }

  applyFilters() {
    this.filteredJobs = this.jobs.filter(job => {
      const srcMatch = !this.filterSource ||
        job.source?.toLowerCase() === this.filterSource.toLowerCase();

      const locMatch = !this.filterLocation ||
        job.location?.toLowerCase() === this.filterLocation.toLowerCase();

      const titleMatch = !this.filterTitle ||
        job.title?.toLowerCase() === this.filterTitle.toLowerCase();

      return srcMatch && locMatch && titleMatch;
    });

    this.setPage(1);
  }

  clearFilter() {
    this.filterSource   = '';
    this.filterLocation = '';
    this.filterTitle    = '';
    this.filteredJobs   = [...this.jobs];
    this.setPage(1);
  }

  setPage(page: number) {
    this.currentPage = page;
    const start = (page - 1) * this.pageSize;
    this.paginatedJobs = this.filteredJobs.slice(start, start + this.pageSize);
  }

  totalPages() {
    return Math.ceil(this.filteredJobs.length / this.pageSize);
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }
}