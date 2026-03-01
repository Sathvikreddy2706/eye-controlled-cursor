// Placeholder for eye-tracking integration
// Currently mirrors mouse movements

const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
});

// Future: connect to WebSocket or REST endpoint
// for receiving gaze coordinates from a backend or
// local tracking library.
