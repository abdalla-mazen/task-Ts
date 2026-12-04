// Q1

class User {
  private notebooks: NoteBook[] = [];
  constructor(
    public id: number,
    public name: string,
    public email: string,
    private password: string,
    protected phone: string,
    public age: number,
  ) {
    if (age < 18 || age > 60) {
      throw new Error("Invalid age");
    }
  }

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  removeNotebook(notebook: NoteBook): void {
    this.notebooks = this.notebooks.filter((n) => n !== notebook);
  }
}

const user1 = new User(
  1,
  "Abdo",
  "abdo@example.com",
  "password123",
  "1234567890",
  25,
);

console.log(user1);

// ===========================================================================================
// Q2

class Admin extends User {
  constructor(public manageNotes: boolean) {
    super(1, "Abdoo", "abdoo@example.com", "password1223", "1234567890", 25);
  }
}

const admin1 = new Admin(true);

console.log(admin1);

// ==========================================================================================
// Q3

class Note {
  constructor(
    public id: number,
    public title: string,
    public content: string,
     public author: User,
  ) {}

  preview(): string {
    return this.content;
  }
}

const note1 = new Note(
  1,
  "Note Title",
  "This is the content of the note.",
  user1,
);

console.log(note1.preview());

// ==========================================================================================
// Q4

class NoteBook {
  private notes: Note[] = [];

  addNote(note: Note) {
    this.notes.push(note);
  }

  removeNote(note: Note) {
    this.notes = this.notes.filter((n) => n !== note);
  }

  displayNotes(): void {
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

const note2 = new Note(
  1,
  "Note Title",
  "This is the content of the note.",
  user1
);

console.log(note2.author.name);

// ===========================================================================================
// Q7

class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    this.items = this.items.filter(
      (i) => i !== item
    );
  }

  getAllItems(): T[] {
    return this.items;
  }
}

const numbers = new Storage<number>();

numbers.addItem(10);
numbers.addItem(20);

console.log(numbers.getAllItems());

const names = new Storage<string>();

names.addItem("Abdo");
names.addItem("Ahmed");

console.log(names.getAllItems());