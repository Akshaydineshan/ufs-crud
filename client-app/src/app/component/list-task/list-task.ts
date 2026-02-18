import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Task } from '../../services/task';
import { HttpClientModule } from '@angular/common/http';


interface TaskModel {
  id: number;
  title: string;
  description: string;
  taskDate: Date;
  reccurent: boolean;
  recurrentPeriod: string;
}
@Component({
  selector: 'app-list-task',
  imports: [RouterLink, CommonModule, FormsModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './list-task.html',
  styleUrl: './list-task.scss',
})
export class ListTask {
  tasks: any[] = []
  constructor(private taskService: Task) {
  }


  ngOnInit() {
    this.fetchTasks()
  }


  fetchTasks() {
    this.taskService.getTasks().subscribe({
      next: (response:any) => {
        this.tasks =response.data;
      },

      error: (error) => {
        console.error('Error fetching tasks:', error);
      }
    });
  }

}
