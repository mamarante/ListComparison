// Store the data globally
let currentData = {
    followers: [],
    following: [],
    previousFollowers: [],
    previousFollowing: []
};

let results = {
    currentFollowers: [],
    currentFollowing: [],
    mutualFollowers: [],
    notFollowingBack: [],
    followersOnly: [],
    newFollowers: [],
    lostFollowers: [],
    newFollowing: [],
    unfollowed: []
};

// Initialize event listeners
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

    // Analyze button
    document.getElementById('analyze-btn').addEventListener('click', analyzeFiles);
});

// Read and parse file
async function readFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}

// Clean the list by removing display names
// Usernames/handles don't have spaces, so we keep only lines without spaces
function cleanList(text) {
    const lines = text.split('\n');
    const cleaned = [];

    for (let line of lines) {
        const trimmed = line.trim();

        // Skip empty lines
        if (!trimmed) continue;

        // Only keep lines that don't contain spaces (these are usernames/handles)
        // Display names like "Darrol Harrison" have spaces, so they'll be filtered out
        if (!trimmed.includes(' ')) {
            cleaned.push(trimmed.toLowerCase()); // Normalize to lowercase for comparison
        }
    }

    // Remove duplicates and return sorted
    return [...new Set(cleaned)].sort();
}

// Analyze uploaded files
async function analyzeFiles() {
    try {
        // Get file inputs
        const followersCurrent = document.getElementById('followers-current').files[0];
        const followingCurrent = document.getElementById('following-current').files[0];
        const followersPrevious = document.getElementById('followers-previous').files[0];
        const followingPrevious = document.getElementById('following-previous').files[0];

        // Validate required files
        if (!followersCurrent || !followingCurrent) {
            alert('Please upload both current followers and following lists!');
            return;
        }

        // Read and clean current lists
        const followersText = await readFile(followersCurrent);
        const followingText = await readFile(followingCurrent);

        currentData.followers = cleanList(followersText);
        currentData.following = cleanList(followingText);

        // Read and clean previous lists if provided
        if (followersPrevious) {
            const previousFollowersText = await readFile(followersPrevious);
            currentData.previousFollowers = cleanList(previousFollowersText);
        } else {
            currentData.previousFollowers = [];
        }

        if (followingPrevious) {
            const previousFollowingText = await readFile(followingPrevious);
            currentData.previousFollowing = cleanList(previousFollowingText);
        } else {
            currentData.previousFollowing = [];
        }

        // Perform analysis
        performAnalysis();

        // Display results
        displayResults();

    } catch (error) {
        console.error('Error analyzing files:', error);
        alert('Error processing files: ' + error.message);
    }
}

// Perform all comparisons and analyses
function performAnalysis() {
    const { followers, following, previousFollowers, previousFollowing } = currentData;

    // Current lists
    results.currentFollowers = [...followers];
    results.currentFollowing = [...following];

    // Mutual followers (people who follow you AND you follow them)
    results.mutualFollowers = followers.filter(user => following.includes(user));

    // You follow but they don't follow back
    results.notFollowingBack = following.filter(user => !followers.includes(user));

    // They follow you but you don't follow them
    results.followersOnly = followers.filter(user => !following.includes(user));

    // Compare with previous lists if available
    if (previousFollowers.length > 0) {
        // New followers (in current but not in previous)
        results.newFollowers = followers.filter(user => !previousFollowers.includes(user));

        // Lost followers (in previous but not in current)
        results.lostFollowers = previousFollowers.filter(user => !followers.includes(user));
    } else {
        results.newFollowers = [];
        results.lostFollowers = [];
    }

    if (previousFollowing.length > 0) {
        // New following (in current but not in previous)
        results.newFollowing = following.filter(user => !previousFollowing.includes(user));

        // Unfollowed (in previous but not in current)
        results.unfollowed = previousFollowing.filter(user => !following.includes(user));
    } else {
        results.newFollowing = [];
        results.unfollowed = [];
    }
}

// Display results in the UI
function displayResults() {
    // Show results section
    document.getElementById('results-section').style.display = 'block';

    // Update counts and lists
    updateResultCard('current-followers', results.currentFollowers, 'followers-count');
    updateResultCard('current-following', results.currentFollowing, 'following-count');
    updateResultCard('mutual-followers', results.mutualFollowers, 'mutual-count');
    updateResultCard('not-following-back', results.notFollowingBack, 'not-following-back-count');
    updateResultCard('followers-only', results.followersOnly, 'followers-only-count');
    updateResultCard('new-followers', results.newFollowers, 'new-followers-count');
    updateResultCard('lost-followers', results.lostFollowers, 'lost-followers-count');
    updateResultCard('new-following', results.newFollowing, 'new-following-count');
    updateResultCard('unfollowed', results.unfollowed, 'unfollowed-count');

    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

// Update individual result card
function updateResultCard(listId, data, countId) {
    const listElement = document.getElementById(listId + '-list');
    const countElement = document.getElementById(countId);

    // Update count
    countElement.textContent = data.length;

    // Update list
    if (data.length === 0) {
        listElement.innerHTML = '<p class="empty-message">No users found</p>';
    } else {
        listElement.innerHTML = '<ul>' +
            data.map(user => `<li>@${user}</li>`).join('') +
            '</ul>';
    }
}

// Export list to text file
function exportList(listType) {
    const listMap = {
        'current-followers': { data: results.currentFollowers, filename: 'followers_cleaned.txt' },
        'current-following': { data: results.currentFollowing, filename: 'following_cleaned.txt' },
        'mutual-followers': { data: results.mutualFollowers, filename: 'mutual_followers.txt' },
        'not-following-back': { data: results.notFollowingBack, filename: 'not_following_back.txt' },
        'followers-only': { data: results.followersOnly, filename: 'followers_only.txt' },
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
