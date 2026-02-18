import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class Task {
  private API_URL = 'http://localhost:3000';
  private taskAddUrl = '/api/task';
  private taskGetUrl = '/api/task';

  constructor(private http: HttpClient) {

  }


  getTasks():Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}${this.taskGetUrl}`);
  }

  addTask(task: any) {
    return this.http.post(`${this.API_URL}${this.taskAddUrl}`, task);
  }

}
