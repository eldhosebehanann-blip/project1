import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrls: ['./course.css'],
})
export class Course {

  course = [
    {
      id: 1,
      title: "RDBMS",
      description: " rdbms is the relational database",
      image: "RDBMS.png",
    },
    {
      id: 2,
      title: "PYTHON",
      description: "learn more",
      image: "python.jpg",
    },
    {
      id: 3,
      title: "JAVAscript",
      description: "learn more",
      image: "java.jpg",
    },
    {
      id: 4,
      title: "System Software",
      description: " learn more",
      image: "ss.jpg",
    },
    {
      id: 5,
      title: "FrondEnd",
      description: " learn more",
      image: "frond.jpeg",
    },
    {
      id: 6,
      title: "BackEnd",
      description: " learn more",
      image: "back.jpg",
    }
  ];

}
