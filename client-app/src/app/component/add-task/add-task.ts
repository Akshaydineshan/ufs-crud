import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Task } from '../../services/task';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-task',
  imports: [RouterLink, CommonModule, FormsModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.scss',
})
export class AddTask {
  addTaskForm!: FormGroup

  weaklyRecurrentOptions: any[] = [
    { id: 1, value: 'monday' },
    { id: 2, value: 'tuesday' },
    { id: 3, value: 'wednesday' },
    { id: 4, value: 'thursday' },
    { id: 5, value: 'friday' },
    { id: 6, value: 'saturday' },
    { id: 7, value: 'sunday' }
  ]

  monthlyRecurrentOptions: any[] = [
    { id: 1, value: '1' },
    { id: 2, value: '2' },
    { id: 3, value: '3' },
    { id: 4, value: '4' },
    { id: 5, value: '5' },
    { id: 6, value: '6' },
    { id: 7, value: '7' },
    { id: 8, value: '8' },
    { id: 9, value: '9' },
    { id: 10, value: '10' },
    { id: 11, value: '11' },
    { id: 12, value: '12' },
    { id: 13, value: '13' },
    { id: 14, value: '14' },
    { id: 15, value: '15' },
    { id: 16, value: '16' },
    { id: 17, value: '17' },
    { id: 18, value: '18' },
    { id: 19, value: '19' },
    { id: 20, value: '20' },
    { id: 21, value: '21' },
    { id: 22, value: '22' },
    { id: 23, value: '23' },
    { id: 24, value: '24' },
    { id: 25, value: '25' },
    { id: 26, value: '26' },
    { id: 27, value: '27' },
    { id: 28, value: '28' },
    { id: 29, value: '29' },
    { id: 30, value: '30' },
    { id: 31, value: '31' },
  ]

  constructor(private fb: FormBuilder, private taskService: Task, private router: Router) {

  }

  ngOnInit(): void {
    this.initAddTaskForm()
  }


  private initAddTaskForm(): void {
    this.addTaskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      taskDate: ['', Validators.required],
      recurrent: [false],
      recurrentPeriod: ['',],
      recurrentMonthDay: ['',],
      recurrentWeaklyDay: ['',]
    })
  }



  onSubmit() {
    if (this.addTaskForm.valid) {
      console.log(this.addTaskForm.value);

      let formValue = this.addTaskForm.value

      if (formValue.recurrentWeaklyDay && formValue.recurrentMonthDay) {
        alert('Please select either weakly or monthly recurrent day')
        return
      }

      let task = {
        title: formValue.title,
        description: formValue.description,
        taskDate: formValue.taskDate,
        recurrent: formValue.recurrent,
        recurrentPeriod: formValue.recurrentPeriod ||null,
        recurrentMonthDay: formValue.recurrentMonthDay,
        recurrentWeaklyDay: formValue.recurrentWeaklyDay
      }

      this.taskService.addTask(task).subscribe({
        next: (res: any) => {
          if (res.success) {
            alert('Task added successfully')
            this.router.navigate(['/list-task'])
          }

        },
        error: (err) => {
          alert('Error adding task')
        }
      })



      console.log(task);
    } else {
      console.log('Form is invalid');
    }
  }
}
