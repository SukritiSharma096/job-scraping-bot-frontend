import { Component, OnInit } from '@angular/core';
import { Job, JobService } from '../job.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  jobs: Job[] = [];
  totalJobs = 0;
  sources: { [key: string]: number } = {};
  locations: { [key: string]: number } = {};

  objectKeys = Object.keys;

  constructor(private jobService: JobService) {}

  ngOnInit() {
    this.jobService.getAllJobs().subscribe(data => {
      this.jobs = data;
      this.totalJobs = data.length;

      data.forEach(j => {
        this.sources[j.source] = (this.sources[j.source] || 0) + 1;
        this.locations[j.location] = (this.locations[j.location] || 0) + 1;
      });
    });
  }
}