//============================================//
//   Main JS for Location Cards Interactions  //
//============================================//
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('locations-container');
  const searchInput = document.getElementById('search-input');
  const sortAzBtn = document.getElementById('sort-az');
  const sortZaBtn = document.getElementById('sort-za');
  const resetBtn = document.getElementById('reset-view');



  //========================================//
  //     Store Original State for Reset     //
  //========================================//
  const originalHTML = container.innerHTML;

  function filterCards(query) {
    const cards = document.querySelectorAll('.location-card');
    const q = query.toLowerCase();

    for (let i = 0; i < cards.length; i++) {
      const title = cards[i].querySelector('h2').textContent.toLowerCase();
      const desc = cards[i].querySelector('p').textContent.toLowerCase();

      if (title.includes(q) || desc.includes(q) || q === '') {
        cards[i].style.display = '';
      } else {
        cards[i].style.display = 'none';
      }
    }
  }

  function sortCards(asc) {
    const cards = Array.from(document.querySelectorAll('.location-card'));

    cards.sort(function(a, b) {
      const aText = a.querySelector('h2').textContent;
      const bText = b.querySelector('h2').textContent;

      if (asc === true) {
        return aText.localeCompare(bText);
      } else {
        return bText.localeCompare(aText);
      }
    });

    for (let i = 0; i < cards.length; i++) {
      container.appendChild(cards[i]);
    }
  }



  
  // ========================================//
  //               Reset Cards              //                     
  // ========================================//    
  function resetView() {
    container.innerHTML = originalHTML;
    filterCards(searchInput.value);
  }

  searchInput.addEventListener('input', function(e) {
    filterCards(e.target.value);
  });

  sortAzBtn.addEventListener('click', function() {
    sortCards(true);
  });

  sortZaBtn.addEventListener('click', function() {
    sortCards(false);
  });

  resetBtn.addEventListener('click', function() {
    searchInput.value = '';
    resetView();
  });
});