import { Injectable } from '@nestjs/common';
import { CreateBookDto } from '../../../../libs/contracts/src/books/create-book.dto';
import { UpdateBookDto } from '../../../../libs/contracts/src/books/update-book.dto';
import { BookDto } from '../../../../libs/contracts/src/books/book.dto';

@Injectable()
export class BooksService {
  private books: BookDto[] = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      rating: 4.5,
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      rating: 4.8,
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      rating: 4.7,
    },
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      rating: 4.6,
    },
  ];
  create(createBookDto: CreateBookDto) {
    const newBook: BookDto = {
      ...createBookDto,
      id: this.books.length + 1,
    };
    this.books.push(newBook);
    return newBook;
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    const findOne = this.books.find((book) => book.id === id);
    return findOne;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      return null;
    }
    const updateBook = {
      ...this.books[bookIndex],
      ...updateBookDto,
    };
    this.books[bookIndex] = updateBook;
    return updateBook;
  }

  remove(id: number) {
    this.books = this.books.filter((book) => book.id !== id);
    return this.books;
  }
}
