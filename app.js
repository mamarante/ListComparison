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
// File format alternates between handles and display names (some users have no display name)
// Handles cannot have spaces or emojis, display names can
function cleanList(text) {
    const lines = text.split('\n');
    const cleaned = [];

    // Regex to detect emojis - covers most emoji Unicode ranges
    const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F910}-\u{1F96B}\u{1F980}-\u{1F9E0}\u{FE00}-\u{FE0F}\u{2194}-\u{2199}\u{21A9}-\u{21AA}\u{231A}-\u{231B}\u{23E9}-\u{23EC}\u{23F0}\u{23F3}\u{25AA}-\u{25AB}\u{25B6}\u{25C0}\u{25FB}-\u{25FE}\u{2934}-\u{2935}\u{2B05}-\u{2B07}\u{2B1B}-\u{2B1C}\u{3030}\u{303D}\u{3297}\u{3299}\u{00A9}\u{00AE}\u{203C}\u{2049}\u{2122}\u{2139}\u{2328}\u{23CF}\u{24C2}\u{25B6}\u{25C0}\u{2600}-\u{2604}\u{260E}\u{2611}\u{2614}-\u{2615}\u{2618}\u{261D}\u{2620}\u{2622}-\u{2623}\u{2626}\u{262A}\u{262E}-\u{262F}\u{2638}-\u{263A}\u{2640}\u{2642}\u{2648}-\u{2653}\u{2660}\u{2663}\u{2665}-\u{2666}\u{2668}\u{267B}\u{267E}-\u{267F}\u{2692}-\u{2697}\u{2699}\u{269B}-\u{269C}\u{26A0}-\u{26A1}\u{26AA}-\u{26AB}\u{26B0}-\u{26B1}\u{26BD}-\u{26BE}\u{26C4}-\u{26C5}\u{26C8}\u{26CE}-\u{26CF}\u{26D1}\u{26D3}-\u{26D4}\u{26E9}-\u{26EA}\u{26F0}-\u{26F5}\u{26F7}-\u{26FA}\u{26FD}\u{2702}\u{2705}\u{2708}-\u{270D}\u{270F}\u{2712}\u{2714}\u{2716}\u{271D}\u{2721}\u{2728}\u{2733}-\u{2734}\u{2744}\u{2747}\u{274C}\u{274E}\u{2753}-\u{2755}\u{2757}\u{2763}-\u{2764}\u{2795}-\u{2797}\u{27A1}\u{27B0}\u{27BF}\u{2934}-\u{2935}\u{2B05}-\u{2B07}\u{2B1B}-\u{2B1C}\u{2B50}\u{2B55}\u{3030}\u{303D}\u{3297}\u{3299}]/u;

    for (let line of lines) {
        const trimmed = line.trim();

        // Skip empty lines
        if (!trimmed) continue;

        // Only keep lines that are valid handles:
        // - No spaces (handles can't have spaces, display names often do)
        // - No emojis (handles can't have emojis, display names often do)
        const hasSpace = trimmed.includes(' ');
        const hasEmoji = emojiRegex.test(trimmed);

        if (!hasSpace && !hasEmoji) {
            cleaned.push(trimmed.toLowerCase()); // Normalize to lowercase for comparison
        }
    }

    // Remove duplicates (some users use their handle as display name) and return sorted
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
