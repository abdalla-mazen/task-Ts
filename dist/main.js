"use strict";
// Q1
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
        if (age < 18 || age > 60) {
            throw new Error("Invalid age");
        }
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
    removeNotebook(notebook) {
        this.notebooks = this.notebooks.filter((n) => n !== notebook);
    }
}
const user1 = new User(1, "Abdo", "abdo@example.com", "password123", "1234567890", 25);
console.log(user1);
// ===========================================================================================
// Q2
class Admin extends User {
    manageNotes;
    constructor(manageNotes) {
        super(1, "Abdoo", "abdoo@example.com", "password1223", "1234567890", 25);
        this.manageNotes = manageNotes;
    }
}
const admin1 = new Admin(true);
console.log(admin1);
// ==========================================================================================
// Q3
class Note {
    id;
    title;
    content;
    author;
    constructor(id, title, content, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
    }
    preview() {
        return this.content;
    }
}
const note1 = new Note(1, "Note Title", "This is the content of the note.", user1);
console.log(note1.preview());
// ==========================================================================================
// Q4
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(note) {
        this.notes = this.notes.filter((n) => n !== note);
    }
    displayNotes() {
        console.log(this.notes);
    }
}
const noteBook = new NoteBook();
noteBook.addNote(note1);
noteBook.displayNotes();
// ===========================================================================================
// Q5
const notebook1 = new NoteBook();
const notebook2 = new NoteBook();
user1.addNotebook(notebook1);
user1.addNotebook(notebook2);
user1.removeNotebook(notebook1);
// ===========================================================================================
// Q6
const note2 = new Note(1, "Note Title", "This is the content of the note.", user1);
console.log(note2.author.name);
// ===========================================================================================
// Q7
//# sourceMappingURL=main.js.map