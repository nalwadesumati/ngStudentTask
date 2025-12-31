import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-component',
  templateUrl: './student-component.component.html',
  styleUrls: ['./student-component.component.scss'],
})
export class StudentComponentComponent implements OnInit {
  stdArr: Array<Istudent> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      Email: 'jd@gmail.com',
      contact: 34555555,
      stdId: '456',
    },
    {
      fname: 'Alice',
      lname: 'Smith',
      Email: 'alice.smith@gmail.com',
      contact: 98765432,
      stdId: '457',
    },
    {
      fname: 'Sara',
      lname: 'Khan',
      Email: 'sara.khan@gmail.com',
      contact: 88997766,
      stdId: '459',
    },
    {
      fname: 'Michael',
      lname: 'Brown',
      Email: 'michael.brown@gmail.com',
      contact: 91234567,
      stdId: '458',
    },
  ];
  isInEditMode: boolean = false;
  editId!: string;
  ///GETTING VALUE FROM CONTROLS
  @ViewChild('fname') fname!: ElementRef;
  @ViewChild('lname') lname!: ElementRef;
  @ViewChild('email') email!: ElementRef;
  @ViewChild('contact') contact!: ElementRef;

  constructor(private _matDialog: MatDialog, private _snackBar: MatSnackBar) {}

  ngOnInit(): void {}

  uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
      /[xy]/g,
      (character) => {
        const random = (Math.random() * 16) | 0;
        const value = character === 'x' ? random : (random & 0x3) | 0x8;
        return value.toString(16);
      }
    );
  };

  onStdAdd() {
    let fnameVal = this.fname.nativeElement.value.trim();
    let lnameVal = this.lname.nativeElement.value.trim();

    if (fnameVal.length === 0 || lnameVal.length === 0) {
      this._snackBar.open('Please enter First Name and Last Name!', 'Close', {
        duration: 3000,
        verticalPosition: 'top',
      });
      return;
    }

    //STD_OBJ
    let STD_OBJ: Istudent = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      Email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      stdId: this.uuid(),
    };

    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.contact.nativeElement.value = '';

    console.log(STD_OBJ);
    this.stdArr.push(STD_OBJ);
  }

  trackById(index: number, item: Istudent) {
    return item.stdId;
  }
  onRemove(id: string) {
    //open dilog box  >> close
    let MatConfig = new MatDialogConfig();
    MatConfig.disableClose = true;
    MatConfig.width = '500px';
    let matDilogRef = this._matDialog.open(GetConfirmComponent, MatConfig);
    matDilogRef.afterClosed().subscribe((res) => {
      if (res) {
        let getIndex = this.stdArr.findIndex((s) => s.stdId === id);
        let std = this.stdArr.splice(getIndex, 1);
        this._snackBar.open(
          `This student ${std[0].fname} ${std[0].lname} with id ${id} Removed Successfully!!! `,
          `close`,
          {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000,
          }
        );
      }
    });
  }

  onEdit(std: Istudent) {
    this.fname.nativeElement.value = std.fname;
    this.lname.nativeElement.value = std.lname;
    this.email.nativeElement.value = std.Email;
    this.contact.nativeElement.value = std.contact;
    this.editId = std.stdId;

    this.isInEditMode = true;
  }
  onUpdate() {
    //updated obj
    let updated_obj: Istudent = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      Email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      stdId: this.editId,
    };
    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.contact.nativeElement.value = '';

    let getIndex = this.stdArr.findIndex((s) => s.stdId === this.editId);
    this.stdArr[getIndex] = updated_obj;
    this.isInEditMode = false;
    this._snackBar.open(
      `This student ${updated_obj.fname} ${updated_obj.lname} with id ${this.editId} Updated Successfully!!! `,
      `close`,
      {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 3000,
      }
    );
  }
}
