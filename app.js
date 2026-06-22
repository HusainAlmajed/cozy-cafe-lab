const mainTitle = document.querySelector('#main-title');
const btnClr = document.querySelector('#bg-color-btn');
const quote = document.querySelector('#quote-of-the-day');
const hTitle = document.querySelectorAll('.highlight-title');
const pastM = document.querySelector('#past-menu-items');
const liEl = document.createElement('li' , );
const specLiEl = document.createElement('li' , );
const cafeSpec = document.querySelector('#cafe-specialties');
const newBlog = document.querySelector('#blogs');
const newPost = document.createElement('div');
const newHead = document.createElement('h3' , );
const newDesc = document.createElement('p');
const bdy = document.querySelector('body');

mainTitle.textContent = 'Welcome to the Cozy Cafe';
// mainTitle.style.textAlign = 'center'; //not working

// newBlog.textContent = 'New Blog';
newPost.classList.add('blog-post');
newHead.textContent = 'Karak Tea Tasting Event';
newDesc.textContent = 'Best karak in the whole country!!';

newPost.append(newHead);
newPost.append(newDesc);
newBlog.append(newPost)


btnClr.addEventListener ('click' , function () {
    if (bdy.style.backgroundColor === 'pink') {
        bdy.style.backgroundColor = '';
    }else{
    bdy.style.backgroundColor = 'pink';
    }
})

quote.textContent = 'Life happens, coffee helps.';
// console.log(quote);

hTitle.forEach(function(item) {
    item.style.fontStyle = 'italic';
    // console.log(item);
});
// hTitle.style.backgroundColor = 'red'
specLiEl.textContent = 'Rose Cake';
pastM.append(specLiEl);

liEl.textContent = 'Karak Tea';
cafeSpec.append(liEl);




