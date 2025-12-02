import { Injectable } from '@angular/core';

export interface Inspiration {
  quote: string;
  author: string;
  challenge: string;
}

@Injectable({
  providedIn: 'root',
})
export class InspirationService {
  private inspirations: Inspiration[] = [
    {
      quote: 'The only impossible journey is the one you never begin.',
      author: 'Tony Robbins',
      challenge: 'Take a 15-minute walk outside.',
    },
    {
      quote: 'Small steps every day become big changes over time.',
      author: 'Unknown',
      challenge: 'Drink a full bottle of water before noon.',
    },
    {
      quote:
        'You are allowed to be a masterpiece and a work in progress at the same time.',
      author: 'Sophia Bush',
      challenge: 'Send a kind message to someone today.',
    },
    {
      quote: 'Done is better than perfect.',
      author: 'Sheryl Sandberg',
      challenge: 'Finish one small task you’ve been avoiding.',
    },
    {
      quote: 'Your only limit is your mind.',
      author: 'Unknown',
      challenge: 'Write down 3 things you’re grateful for.',
    },
    {
      quote: 'Believe you can and you’re halfway there.',
      author: 'Theodore Roosevelt',
      challenge: 'Say one positive affirmation out loud.',
    },
    {
      quote: 'Doubt kills more dreams than failure ever will.',
      author: 'Suzy Kassem',
      challenge: 'Try something new for 10 minutes.',
    },
    {
      quote: 'Act as if what you do makes a difference. It does.',
      author: 'William James',
      challenge: 'Help someone today in a small way.',
    },
    {
      quote: 'You miss 100% of the shots you don’t take.',
      author: 'Wayne Gretzky',
      challenge: 'Start a task you’ve been procrastinating.',
    },
    {
      quote: 'Happiness depends upon ourselves.',
      author: 'Aristotle',
      challenge: 'Do one thing today that brings you joy.',
    },
    {
      quote:
        'Success is not final, failure is not fatal: It is the courage to continue that counts.',
      author: 'Winston Churchill',
      challenge: 'Reflect for 5 minutes on your progress.',
    },
    {
      quote: 'In the middle of every difficulty lies opportunity.',
      author: 'Albert Einstein',
      challenge: 'Turn one problem into a small action step.',
    },
    {
      quote: 'Do what you can, with what you have, where you are.',
      author: 'Theodore Roosevelt',
      challenge: 'Clean one small area of your room.',
    },
    {
      quote: 'Don’t wait. The time will never be just right.',
      author: 'Napoleon Hill',
      challenge: 'Start your day with a 2-minute stretch.',
    },
    {
      quote: 'Everything you can imagine is real.',
      author: 'Pablo Picasso',
      challenge: 'Do a 5-minute meditation.',
    },
    {
      quote: 'Whether you think you can or you think you can’t, you’re right.',
      author: 'Henry Ford',
      challenge: 'Replace one negative thought with a positive one.',
    },
    {
      quote: 'If you can dream it, you can do it.',
      author: 'Walt Disney',
      challenge: 'Write down one goal for this week.',
    },
    {
      quote:
        'What you get by achieving your goals is not as important as what you become by achieving them.',
      author: 'Zig Ziglar',
      challenge: 'Drink a full glass of water now.',
    },
    {
      quote:
        'Keep going. Everything you need will come to you at the perfect time.',
      author: 'Unknown',
      challenge: 'Take 10 slow, deep breaths.',
    },
    {
      quote: 'Be the change that you wish to see in the world.',
      author: 'Mahatma Gandhi',
      challenge: 'Do one random act of kindness.',
    },
    {
      quote: 'Fall seven times, stand up eight.',
      author: 'Japanese Proverb',
      challenge: 'Write down something you overcame.',
    },
    {
      quote: 'Everything has beauty, but not everyone sees it.',
      author: 'Confucius',
      challenge: 'Take a picture of something beautiful today.',
    },
    {
      quote: 'It always seems impossible until it’s done.',
      author: 'Nelson Mandela',
      challenge: 'Break one big task into 3 small steps.',
    },
    {
      quote: 'Turn your wounds into wisdom.',
      author: 'Oprah Winfrey',
      challenge: 'Write a lesson you learned recently.',
    },
    {
      quote: 'Don’t stop when you’re tired. Stop when you’re done.',
      author: 'Unknown',
      challenge: 'Work for 10 minutes without distractions.',
    },
    {
      quote: 'What we think, we become.',
      author: 'Buddha',
      challenge: 'Smile at yourself in the mirror.',
    },
    {
      quote: 'Do something today that your future self will thank you for.',
      author: 'Sean Patrick Flanery',
      challenge: 'Make tomorrow’s to-do list.',
    },
    {
      quote: 'The best way to predict the future is to create it.',
      author: 'Abraham Lincoln',
      challenge: 'Plan one small improvement for your life.',
    },
    {
      quote: 'The secret of getting ahead is getting started.',
      author: 'Mark Twain',
      challenge: 'Start a task for just 5 minutes.',
    },
    {
      quote: 'Stars can’t shine without darkness.',
      author: 'Unknown',
      challenge: 'Write down something you’re proud of.',
    },
  ];

  constructor() {}

  getTodayInspiration(): Inspiration {
    const today = new Date();
    const index = today.getDate() % this.inspirations.length;
    return this.inspirations[index];
  }

  getRandomInspiration(): Inspiration {
    const randomIndex = Math.floor(Math.random() * this.inspirations.length);
    return this.inspirations[randomIndex];
  }
}
