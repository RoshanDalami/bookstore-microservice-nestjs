import { Inject, Injectable } from '@nestjs/common';
import { CreateBookDto } from '../../../../libs/contracts/src/books/create-book.dto';
import { UpdateBookDto } from '../../../../libs/contracts/src/books/update-book.dto';
import { ClientProxy } from '@nestjs/microservices';
@Injectable()
export class BooksService {
  constructor(
    @Inject('BOOKS_CLIENT') private readonly booksClient: ClientProxy,
  ) {}
  create(createBookDto: CreateBookDto) {
    return this.booksClient.send('books.create', createBookDto);
  }

  findAll() {
    return this.booksClient.send('books.findAll', {});
  }

  findOne(id: number) {
    return this.booksClient.send('books.findOne', id);
  }

  update(updateBookDto: UpdateBookDto) {
    return this.booksClient.send('books.update', { ...updateBookDto });
  }

  remove(id: number) {
    return this.booksClient.send('books.remove', id);
  }
}
