import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Online_Loan_Applicationtest';
  @ViewChild('LoanForm') LoanForm !: NgForm

  ononloansubmit(){
    if(this.LoanForm.invalid){
      return this.LoanForm.control.markAllAsTouched()
    }
    console.log(this.LoanForm.value);
    this.LoanForm.reset()
    
  }
}
