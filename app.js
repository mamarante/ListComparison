// Store results globally
let results = {
    newFollowers: [],
    lostFollowers: [],
    newFollowing: [],
    unfollowed: []
};

// Initialize event listeners when page loads
document.addEventListener('DOMContentLoaded', () => {
    // File input change listeners to show selected file names
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            const fileName = e.target.files[0]?.name || 'No file selected';
            const nameSpan = document.getElementById(e.target.id + '-name');
            if (nameSpan) {
                nameSpan.textContent = fileName;
            }
        });
    });
});

// Read file and parse into list
async function readFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            // Simple parsing: split by newlines, trim, filter empty, normalize to lowercase
            const lines = text.split('\n')
                .map(line => line.trim().toLowerCase())
                .filter(line => line.length > 0);
            // Remove duplicates
            const uniqueLines = [...new Set(lines)];
            resolve(uniqueLines.sort());
        };
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}

// Compare two lists and return what's new and what's removed
function compareLists(oldList, newList) {
    const added = newList.filter(item => !oldList.includes(item));
    const removed = oldList.filter(item => !newList.includes(item));
    return { added, removed };
}

// Compare followers
async function compareFollowers() {
    try {
        const oldFile = document.getElementById('followers-old').files[0];
        const newFile = document.getElementById('followers-new').files[0];

        if (!oldFile || !newFile) {
            alert('Please upload both old and new followers lists!');
            return;
        }

        // Read both files
        const oldList = await readFile(oldFile);
        const newList = await readFile(newFile);

        // Compare
        const comparison = compareLists(oldList, newList);
        results.newFollowers = comparison.added;
        results.lostFollowers = comparison.removed;

        // Display results
        displayCard('new-followers', results.newFollowers);
        displayCard('lost-followers', results.lostFollowers);

        // Show results section
        document.getElementById('results-section').style.display = 'block';
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error comparing followers:', error);
        alert('Error processing files: ' + error.message);
    }
}

// Compare following
async function compareFollowing() {
    try {
        const oldFile = document.getElementById('following-old').files[0];
        const newFile = document.getElementById('following-new').files[0];

        if (!oldFile || !newFile) {
            alert('Please upload both old and new following lists!');
            return;
        }

        // Read both files
        const oldList = await readFile(oldFile);
        const newList = await readFile(newFile);

        // Compare
        const comparison = compareLists(oldList, newList);
        results.newFollowing = comparison.added;
        results.unfollowed = comparison.removed;

        // Display results
        displayCard('new-following', results.newFollowing);
        displayCard('unfollowed', results.unfollowed);

        // Show results section
        document.getElementById('results-section').style.display = 'block';
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error comparing following:', error);
        alert('Error processing files: ' + error.message);
    }
}

// Display a result card
function displayCard(cardType, data) {
    const card = document.getElementById(cardType + '-card');
    const countElement = document.getElementById(cardType + '-count');
    const listElement = document.getElementById(cardType + '-list');

    // Show card
    card.style.display = 'block';

    // Update count
    countElement.textContent = data.length;

    // Update list
    if (data.length === 0) {
        listElement.innerHTML = '<p class="empty-message">No changes found</p>';
    } else {
        listElement.innerHTML = '<ul>' +
            data.map(user => `<li>@${user}</li>`).join('') +
            '</ul>';
    }
}

// Export list to text file
function exportList(listType) {
    const listMap = {
        'new-followers': { data: results.newFollowers, filename: 'new_followers.txt' },
        'lost-followers': { data: results.lostFollowers, filename: 'lost_followers.txt' },
        'new-following': { data: results.newFollowing, filename: 'new_following.txt' },
        'unfollowed': { data: results.unfollowed, filename: 'unfollowed.txt' }
    };

    const list = listMap[listType];
    if (!list || list.data.length === 0) {
        alert('No data to export!');
        return;
    }

    // Create text content
    const content = list.data.join('\n');

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = list.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
