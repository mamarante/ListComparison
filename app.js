// Store results globally
let results = {
    newFollowers: [],
    lostFollowers: [],
    newFollowing: [],
    unfollowed: []
};

// List cleaning state
let editorState = {
    lines: [],           // Array of line objects: {text: string, deleted: boolean, index: number}
    history: [],         // Array of states for undo
    historyIndex: -1,    // Current position in history
    maxHistory: 50       // Maximum undo steps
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

// ============================================
// LIST CLEANING FUNCTIONS
// ============================================

// Load raw list from file or textarea
async function loadRawList() {
    const fileInput = document.getElementById('raw-list-file');
    const pasteInput = document.getElementById('raw-list-paste');

    let text = '';

    // Check if file is selected
    if (fileInput.files.length > 0) {
        try {
            text = await readFileRaw(fileInput.files[0]);
        } catch (error) {
            alert('Error reading file: ' + error.message);
            return;
        }
    }
    // Otherwise check textarea
    else if (pasteInput.value.trim()) {
        text = pasteInput.value;
    }
    else {
        alert('Please upload a file or paste text first!');
        return;
    }

    // Parse into lines
    const lines = text.split('\n')
        .map((line, index) => ({
            text: line.trim(),
            deleted: false,
            index: index
        }))
        .filter(line => line.text.length > 0); // Remove empty lines

    if (lines.length === 0) {
        alert('No lines found in the input!');
        return;
    }

    // Initialize editor state
    editorState.lines = lines;
    editorState.history = [JSON.parse(JSON.stringify(lines))]; // Deep copy
    editorState.historyIndex = 0;

    // Show editor section
    document.getElementById('editor-section').style.display = 'block';

    // Render lines
    renderEditor();

    // Scroll to editor
    document.getElementById('editor-section').scrollIntoView({ behavior: 'smooth' });
}

// Read file as raw text
function readFileRaw(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}

// Render the editor with all lines
function renderEditor() {
    const editorDiv = document.getElementById('lines-editor');
    const lines = editorState.lines;

    editorDiv.innerHTML = '';

    lines.forEach((line, index) => {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'editor-line' + (line.deleted ? ' deleted' : '');
        lineDiv.textContent = line.text;
        lineDiv.onclick = () => toggleLine(index);
        editorDiv.appendChild(lineDiv);
    });

    updateStats();
    updateUndoRedoButtons();
}

// Toggle line deletion status
function toggleLine(index) {
    // Toggle deleted status
    editorState.lines[index].deleted = !editorState.lines[index].deleted;

    // Save to history (remove any redo states)
    editorState.history = editorState.history.slice(0, editorState.historyIndex + 1);
    editorState.history.push(JSON.parse(JSON.stringify(editorState.lines)));
    editorState.historyIndex++;

    // Limit history size
    if (editorState.history.length > editorState.maxHistory) {
        editorState.history.shift();
        editorState.historyIndex--;
    }

    // Re-render
    renderEditor();
}

// Undo last action
function undo() {
    if (editorState.historyIndex > 0) {
        editorState.historyIndex--;
        editorState.lines = JSON.parse(JSON.stringify(editorState.history[editorState.historyIndex]));
        renderEditor();
    }
}

// Redo last undone action
function redo() {
    if (editorState.historyIndex < editorState.history.length - 1) {
        editorState.historyIndex++;
        editorState.lines = JSON.parse(JSON.stringify(editorState.history[editorState.historyIndex]));
        renderEditor();
    }
}

// Clear all deletions
function clearDeleted() {
    editorState.lines.forEach(line => line.deleted = false);

    // Save to history
    editorState.history = editorState.history.slice(0, editorState.historyIndex + 1);
    editorState.history.push(JSON.parse(JSON.stringify(editorState.lines)));
    editorState.historyIndex++;

    renderEditor();
}

// Update statistics display
function updateStats() {
    const total = editorState.lines.length;
    const deleted = editorState.lines.filter(line => line.deleted).length;
    const kept = total - deleted;

    document.getElementById('total-lines').textContent = total;
    document.getElementById('deleted-lines').textContent = deleted;
    document.getElementById('kept-lines').textContent = kept;
}

// Update undo/redo button states
function updateUndoRedoButtons() {
    document.getElementById('undo-btn').disabled = editorState.historyIndex <= 0;
    document.getElementById('redo-btn').disabled = editorState.historyIndex >= editorState.history.length - 1;
}

// Export cleaned list
function exportCleanedList() {
    const keptLines = editorState.lines
        .filter(line => !line.deleted)
        .map(line => line.text);

    if (keptLines.length === 0) {
        alert('No lines to export! (All lines are marked for deletion)');
        return;
    }

    const content = keptLines.join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned_list.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ============================================
// TAB SWITCHING
// ============================================

function switchTab(tabName) {
    // Remove active class from all tabs and content
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to selected tab
    if (tabName === 'followers') {
        tabBtns[0].classList.add('active');
        document.getElementById('followers-tab').classList.add('active');
    } else if (tabName === 'following') {
        tabBtns[1].classList.add('active');
        document.getElementById('following-tab').classList.add('active');
    }
}

// ============================================
// LIST COMPARISON FUNCTIONS
// ============================================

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
