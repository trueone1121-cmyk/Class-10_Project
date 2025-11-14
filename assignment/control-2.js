//  <script src="controls-2.js"></script>

// isLarger: returns the larger of two numbers (or either if equal)
function isLarger(a, b) {
    return a > b ? a : b;
}

// Demonstration for isLarger
console.log('isLarger(10, 7) ->', isLarger(10, 7)); // 10
console.log('isLarger(5, 5) ->', isLarger(5, 5));   // 5

// isSafeAirspeed: returns true if airspeed is between 184 and 583 (inclusive)
function isSafeAirspeed(airspeed) {
    return typeof airspeed === 'number' && airspeed >= 184 && airspeed <= 583;
}

// Demonstration for isSafeAirspeed
console.log('isSafeAirspeed(300) ->', isSafeAirspeed(300)); // true (within range)
console.log('isSafeAirspeed(600) ->', isSafeAirspeed(600)); // false (outside range)

// confirmAge: returns a message based on age rules (bonus: invalid if < 0)
function confirmAge(age) {
    if (typeof age !== 'number' || Number.isNaN(age)) return 'Invalid age.';
    if (age < 0) return 'Invalid age.';
    if (age < 13) return 'Too young to participate.';
    if (age <= 17) return 'You are allowed to participate.';
    return 'Too old to participate.';
}

// Demonstration for confirmAge
console.log("confirmAge(-1) ->", confirmAge(-1));  // Invalid age.
console.log("confirmAge(10) ->", confirmAge(10));  // Too young to participate.
console.log("confirmAge(15) ->", confirmAge(15));  // You are allowed to participate.
console.log("confirmAge(20) ->", confirmAge(20));  // Too old to participate.

