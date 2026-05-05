import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  jobUrl: string;
  applyLink: string;
  description: string;
  source: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private baseUrl = 'http://localhost:8080/api/jobs';

  constructor(private http: HttpClient) {}

  scrapeJobs(site: string, keyword: string): Observable<Job[]> {
    return this.http.get<Job[]>(
      `${this.baseUrl}/scrape?site=${site}&keyword=${keyword}`
    );
  }

  getAllJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.baseUrl}/getAll`);
  }
}