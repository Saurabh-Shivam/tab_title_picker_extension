document.addEventListener('DOMContentLoaded', function() {
  const getTitleButton = document.getElementById('getTitle');
  const titleDisplay = document.getElementById('titleDisplay');
  
  getTitleButton.addEventListener('click', async function() {
    // showing loading state
    showLoading();
    
    // adding a small delay for better UX
    setTimeout(async () => {
      try {
        // Query the active tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (tab && tab.title) {
          // displaying the title with success styling
          showTitle(tab.title, false);
        } else {
          showTitle('Could not get tab title', true);
        }
      } catch (error) {
        console.error('Error getting tab title:', error);
        showTitle('Error: ' + error.message, true);
      }
    }, 800);
  });
  
  function showLoading() {
    titleDisplay.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <span>Fetching tab title...</span>
      </div>
    `;
    titleDisplay.classList.remove('hidden');
    titleDisplay.classList.add('fade-in');
  }
  
  function showTitle(title, isError = false) {
    const iconClass = isError ? 'fas fa-exclamation-triangle' : 'fas fa-file-alt';
    const errorClass = isError ? 'error' : '';
    
    titleDisplay.innerHTML = `
      <div class="title-content ${errorClass}">
        <i class="title-icon ${iconClass}"></i>
        <div class="title-text">${title}</div>
      </div>
    `;
    
    titleDisplay.classList.remove('hidden');
    titleDisplay.classList.add('fade-in');
    
    // removing animation class after animation completes
    setTimeout(() => {
      titleDisplay.classList.remove('fade-in');
    }, 500);
  }
});