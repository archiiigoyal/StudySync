// ===== CUSTOM CURSOR =====
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Delayed follower effect
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 70);
        });
        
        // Cursor effects on interactive elements
        document.querySelectorAll('button, input, select, a, .goal-checkbox').forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.style.width = '30px';
                cursor.style.height = '30px';
                cursor.style.backgroundColor = 'rgba(46, 204, 113, 0.7)';
                cursorFollower.style.width = '50px';
                cursorFollower.style.height = '50px';
            });
            
            item.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.backgroundColor = 'rgba(52, 152, 219, 0.7)';
                cursorFollower.style.width = '40px';
                cursorFollower.style.height = '40px';
            });
            
            item.addEventListener('click', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
                setTimeout(() => {
                    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 300);
            });
        });
        
        // ===== SET CURRENT DATE =====
        document.addEventListener('DOMContentLoaded', () => {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('productivity-date').value = today;
            updateGoalProgress();
        });
        
        // ===== SCHEDULE CHECKER =====
        document.getElementById('check-schedule').addEventListener('click', checkSchedule);
        
        function checkSchedule() {
            const sleepTime = document.getElementById('sleep-time').value;
            const wakeTime = document.getElementById('wake-time').value;
            const studyTime = document.getElementById('study-time').value;
            
            if (sleepTime && wakeTime && studyTime) {
                // Calculate sleep duration
                const sleepStart = new Date(`1970-01-01T${sleepTime}:00`);
                let sleepEnd = new Date(`1970-01-01T${wakeTime}:00`);
                
                // Adjust for crossing midnight
                if (sleepEnd < sleepStart) {
                    sleepEnd.setDate(sleepEnd.getDate() + 1);
                }
                
                const sleepDuration = (sleepEnd - sleepStart) / (1000 * 60 * 60); // Sleep duration in hours
                
                // Prepare result message
                const resultElement = document.getElementById('result');
                const healthStatusElement = document.getElementById('health-status');
                
                resultElement.innerText = `Your schedule: Sleep from ${formatTime(sleepTime)} to ${formatTime(wakeTime)} (${sleepDuration.toFixed(1)} hours), and study for ${studyTime} hours.`;
                
                // Check if the schedule is healthy
                let healthMessage = '';
                let statusClass = '';
                
                if (sleepDuration < 7) {
                    healthMessage = '⚠️ You need more sleep! Aim for 7-9 hours for optimal cognitive function.';
                    statusClass = 'warning';
                } else if (sleepDuration > 9) {
                    healthMessage = '⚠️ You might be oversleeping. Try reducing your sleep to 7-9 hours for better energy levels.';
                    statusClass = 'warning';
                } else {
                    healthMessage = '✅ Your sleep duration is ideal! Keep maintaining this healthy pattern.';
                    statusClass = 'healthy';
                }
                
                // Check study time balance
                if (studyTime > 8) {
                    healthMessage += ' Consider taking more breaks during your long study sessions.';
                    statusClass = statusClass === 'healthy' ? 'warning' : statusClass;
                }
                
                healthStatusElement.innerText = healthMessage;
                healthStatusElement.className = statusClass;
                
                // Animation effect
                resultElement.style.opacity = '0';
                healthStatusElement.style.opacity = '0';
                
                setTimeout(() => {
                    resultElement.style.opacity = '1';
                    healthStatusElement.style.opacity = '1';
                }, 100);
                
            } else {
                document.getElementById('result').innerText = 'Please fill in all fields.';
                document.getElementById('health-status').innerText = '';
            }
        }
        
        function formatTime(timeString) {
            const [hours, minutes] = timeString.split(':');
            const date = new Date();
            date.setHours(hours);
            date.setMinutes(minutes);
            
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        
        // ===== GOAL LIST =====
        document.getElementById('add-goal').addEventListener('click', addGoal);
        
        function addGoal() {
            const newGoal = document.getElementById('new-goal').value.trim();
            if (newGoal) {
                const goalList = document.getElementById('goal-list');
                const newGoalItem = document.createElement('li');
                
                newGoalItem.innerHTML = `
                    <input type="checkbox" class="goal-checkbox">
                    <span>${newGoal}</span>
                    <button class="delete-goal">×</button>
                `;
                
                goalList.appendChild(newGoalItem);
                document.getElementById('new-goal').value = '';
                
                // Add event listeners to the new checkbox
                newGoalItem.querySelector('.goal-checkbox').addEventListener('change', function() {
                    if (this.checked) {
                        this.parentElement.classList.add('completed');
                    } else {
                        this.parentElement.classList.remove('completed');
                    }
                    updateGoalProgress();
                });
                
                // Add event listener for delete button
                newGoalItem.querySelector('.delete-goal').addEventListener('click', function() {
                    this.parentElement.remove();
                    updateGoalProgress();
                });
                
                updateGoalProgress();
                saveGoals();
            } else {
                // Visual feedback for empty input
                const input = document.getElementById('new-goal');
                input.classList.add('shake');
                setTimeout(() => input.classList.remove('shake'), 500);
            }
        }
        
        // Add event listeners to existing checkboxes
        document.querySelectorAll('.goal-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    this.parentElement.classList.add('completed');
                } else {
                    this.parentElement.classList.remove('completed');
                }
                updateGoalProgress();
            });
        });
        
        function updateGoalProgress() {
            const totalGoals = document.querySelectorAll('#goal-list li').length;
            const completedGoals = document.querySelectorAll('#goal-list li.completed').length;
            
            const progressPercentage = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;
            document.getElementById('goal-progress').style.width = `${progressPercentage}%`;
            document.getElementById('progress-text').textContent = `${completedGoals}/${totalGoals} completed`;
        }
        
        function saveGoals() {
            // This function would save goals to localStorage or a database in a real application
            console.log('Goals saved');
        }
        
        // ===== PRODUCTIVITY TRACKER =====
        const productivityLog = [];
        
        document.getElementById('productivity-level').addEventListener('input', function() {
            document.getElementById('productivity-value').textContent = this.value;
        });
        
        document.getElementById('log-productivity').addEventListener('click', logProductivity);
        
        function logProductivity() {
            const productivityLevel = document.getElementById('productivity-level').value;
            const productivityDate = document.getElementById('productivity-date').value;
            
            if (productivityDate) {
                const entry = {
                    date: new Date(productivityDate).toLocaleDateString(),
                    level: productivityLevel,
                    timestamp: Date.now()
                };
                
                productivityLog.push(entry);
                updateProductivityDisplay();
                
                // Visual confirmation
                const button = document.getElementById('log-productivity');
                button.textContent = 'Logged!';
                setTimeout(() => {
                    button.textContent = 'Log Productivity';
                }, 1500);
            } else {
                alert('Please select a date!');
            }
        }
        
        function updateProductivityDisplay() {
            const recordsContainer = document.getElementById('productivity-records');
            
            if (productivityLog.length > 0) {
                // Sort entries by date, newest first
                const sortedEntries = [...productivityLog].sort((a, b) => b.timestamp - a.timestamp);
                
                let html = '<h3>Recent Entries</h3><ul>';
                sortedEntries.slice(0, 5).forEach(entry => {
                    html += `
                        <li>
                            <span>${entry.date}</span>
                            <span>Level: ${entry.level}/10</span>
                        </li>
                    `;
                });
                html += '</ul>';
                
                recordsContainer.innerHTML = html;
            } else {
                recordsContainer.innerHTML = '<p>No productivity data recorded yet.</p>';
            }
        }
        
        // ===== MOOD TRACKER =====
        const moodLog = [];
        
        document.getElementById('log-mood').addEventListener('click', logMood);
        
        function logMood() {
            const mood = document.getElementById('mood-input').value;
            
            if (mood) {
                const entry = {
                    mood,
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    timestamp: Date.now()
                };
                
                moodLog.push(entry);
                updateMoodDisplay();
                
                // Visual confirmation and reset
                document.getElementById('mood-input').value = '';
                
                // Animation effect
                const moodCard = document.querySelector('.card:nth-child(4)');
                moodCard.classList.add('pulse');
                setTimeout(() => moodCard.classList.remove('pulse'), 500);
            } else {
                alert('Please select your mood!');
            }
        }
        
        function updateMoodDisplay() {
            const recordsContainer = document.getElementById('mood-records');
            
            if (moodLog.length > 0) {
                // Sort entries by timestamp, newest first
                const sortedEntries = [...moodLog].sort((a, b) => b.timestamp - a.timestamp);
                
                let html = '<h3>Mood History</h3><ul>';
                sortedEntries.slice(0, 5).forEach(entry => {
                    html += `
                        <li>
                            <span>${entry.mood}</span>
                            <span>${entry.date} at ${entry.time}</span>
                        </li>
                    `;
                });
                html += '</ul>';
                
                recordsContainer.innerHTML = html;
            } else {
                recordsContainer.innerHTML = '<p>No mood data recorded yet.</p>';
            }
        }
        
        // ===== MOTIVATIONAL QUOTES =====
        const quotes = [
            {
                text: "The only difference between success and failure is the ability to take action.",
                author: "Alexander Graham Bell"
            },
            {
                text: "It does not matter how slowly you go as long as you do not stop.",
                author: "Confucius"
            },
            {
                text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
                author: "Winston Churchill"
            },
            {
                text: "Education is the most powerful weapon which you can use to change the world.",
                author: "Nelson Mandela"
            },
            {
                text: "The future belongs to those who believe in the beauty of their dreams.",
                author: "Eleanor Roosevelt"
            },
            {
                text: "The harder you work for something, the greater you'll feel when you achieve it.",
                author: "Anonymous"
            },
            {
                text: "Don't watch the clock; do what it does. Keep going.",
                author: "Sam Levenson"
            },
            {
                text: "Believe you can and you're halfway there.",
                author: "Theodore Roosevelt"
            }
        ];
        
        document.getElementById('new-quote').addEventListener('click', displayRandomQuote);
        
        function displayRandomQuote() {
            const quoteElement = document.getElementById('quote');
            const authorElement = document.getElementById('quote-author');
            
            // Get a random quote
            const randomIndex = Math.floor(Math.random() * quotes.length);
            const quote = quotes[randomIndex];
            
            // Fade out effect
            quoteElement.style.opacity = '0';
            authorElement.style.opacity = '0';
            
            setTimeout(() => {
                quoteElement.textContent = `"${quote.text}"`;
                authorElement.textContent = `— ${quote.author}`;
                
                // Fade in effect
                quoteElement.style.opacity = '1';
                authorElement.style.opacity = '1';
            }, 500);
        }
        
        // Run once at startup
        displayRandomQuote();