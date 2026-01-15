/* global Handlebars, utils, dataSource */ // eslint-disable-line no-unused-vars
{
  'use strict';

  const select = {
    templateOf: {
      book: '#template-book',
    },
    containerOf: {
      list: '.books-list',
    },
    book: {
      bookImage: '.book__image',
      bookAttribute: 'data-id',
      filters: '.filters',
      ratingFill: '.book__rating__fill',
    }
  };

  const templates = {
    bookList: Handlebars.compile(document.querySelector(select.templateOf.book).innerHTML),
  };

  const classNames = {
    book: {
      favorite: 'favorite',
      hidden: 'hidden',
    },
  };
  
  class BooksList{
    constructor(){
      const thisBookList = this;
      thisBookList.books = dataSource.books;
      thisBookList.filters = [];
      thisBookList.favoriteBooks = [];
      thisBookList.getElements();
      thisBookList.render();
      thisBookList.initActions();
    }
   
    getElements(){
      const thisBookList = this;
      thisBookList.dom = {};
      thisBookList.dom.booksListContainer = document.querySelector(select.containerOf.list);
      thisBookList.dom.booksList = document.querySelector(select.containerOf.list);
    }

    render(){
      const thisBookList = this;
      for (const book of thisBookList.books){

        const ratingBgc = thisBookList.determineRatingBgc(book.rating);
        const ratingWidth = book.rating * 10;

        const htmlForBook = templates.bookList(Object.assign({}, book, {
          'ratingWidth': ratingWidth,
          'ratingBgc': ratingBgc
        }));
        const domElement = utils.createDOMFromHTML(htmlForBook);
        thisBookList.dom.booksListContainer.appendChild(domElement);
      }
    }

    initActions(){
      const thisBookList = this;
      thisBookList.dom.booksList.addEventListener('dblclick', function(event){
        event.preventDefault();
        const targetEvent = event.target;
        const wrapperTargetEvent = targetEvent.closest(select.book.bookImage);
        const bookId = wrapperTargetEvent.getAttribute(select.book.bookAttribute);

        if (!thisBookList.favoriteBooks.includes(bookId)){
          thisBookList.favoriteBooks.push(bookId);
          wrapperTargetEvent.classList.add(classNames.book.favorite);
        }else{
          const indexOfBook = thisBookList.favoriteBooks.indexOf(bookId);
          thisBookList.favoriteBooks.splice(indexOfBook, 1);
          wrapperTargetEvent.classList.remove(classNames.book.favorite);
        }
      });

      const filtersDOM = document.querySelector(select.book.filters);
      filtersDOM.addEventListener('click', function(event){
        thisBookList.filterBooks(event);
        thisBookList.applyFilter();
      });

    }

    filterBooks(event){
      const thisBookList = this;
      if (event.target.tagName == 'INPUT' && event.target.type == 'checkbox' && event.target.name == 'filter'){
        if (event.target.checked){
          if (!thisBookList.filters.includes(event.target.value)){
            thisBookList.filters.push(event.target.value);
          }
        }else{
          if (thisBookList.filters.includes(event.target.value)){
            const indexOfValue = thisBookList.filters.indexOf(event.target.value);
            thisBookList.filters.splice(indexOfValue, 1);
          }
        }
      }
    }

    applyFilter(){
      const thisBookList = this;
      for (const book of thisBookList.books){
        const bookImageHtml = document.querySelector(`[data-id="${book.id}"]`);
        if (book.details.adults){
          if (thisBookList.filters.includes('adults')){
            bookImageHtml.classList.add(classNames.book.hidden);
          }else{
            bookImageHtml.classList.remove(classNames.book.hidden);
          }
        }

        if (book.details.nonFiction){
          if (thisBookList.filters.includes('nonFiction')){
            bookImageHtml.classList.add(classNames.book.hidden);
          }else{
            bookImageHtml.classList.remove(classNames.book.hidden);
          }
        }

      }
    }

    determineRatingBgc(rating){
      if (rating < 6){
        return 'linear-gradient(to bottom,  #fefcea 0%, #f1da36 100%);';
      }else if (rating <= 8){
        return 'linear-gradient(to bottom, #b4df5b 0%,#b4df5b 100%);';
      }else if (rating <= 9){
        return 'linear-gradient(to bottom, #299a0b 0%, #299a0b 100%);';
      }else{
        return 'linear-gradient(to bottom, #ff0084 0%,#ff0084 100%);';
      }
    }
  }

  new BooksList();
}