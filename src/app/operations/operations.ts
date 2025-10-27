import { Component, OnInit, inject } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {NewOperation} from '../components/new-operation/new-operation';
import {TableOperations} from '../components/table-operations/table-operations';

@Component({
  selector: 'app-operations',
  imports: [

    NewOperation,
    TableOperations

  ],
  templateUrl: './operations.html',
  styleUrl: './operations.css'
})
export class Operations implements OnInit {
  private route = inject(ActivatedRoute);


  accountId!: string;


  ngOnInit() {
    this.accountId = this.route.snapshot.params['id'];

  }


}
