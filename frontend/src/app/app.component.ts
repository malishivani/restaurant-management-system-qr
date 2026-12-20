import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TableService } from './core/services/table.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private tableService: TableService
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const table = params.get('table');

      if (table !== null) {
        this.tableService.clearTable();
        this.tableService.setTableNumber(table);
      }

    });

  }

}
