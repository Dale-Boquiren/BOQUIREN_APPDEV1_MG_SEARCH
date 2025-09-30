import { Component, Input, OnChanges } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

interface Website {
  title: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResultsComponent implements OnChanges {
  @Input() searchQuery: string = '';
  
  websites: Website[] = [
    { title: 'Facebook', 
      url: 'https://www.facebook.com', 
      description: 'Connect with friends and share updates.' 
    },
    { title: 'Instagram', 
      url: 'https://www.instagram.com', 
      description: 'Share photos, reels, and stories.' 
    },
    { title: 'Twitter (X)', 
      url: 'https://www.twitter.com', 
      description: 'Follow trends, news, and posts in real time.' 
    },
    { title: 'TikTok', 
      url: 'https://www.tiktok.com', 
      description: 'Watch and share short creative videos.' 
    },
    { title: 'YouTube', 
      url: 'https://www.youtube.com', 
      description: 'Watch, stream, and upload videos online.' 
    },
    { title: 'Reddit', 
      url: 'https://www.reddit.com', 
      description: 'Join communities and explore trending topics.' 
    },
    { title: 'Netflix', 
      url: 'https://www.netflix.com', 
      description: 'Stream movies, series, and originals.' 
    },
    { title: 'Spotify', 
      url: 'https://www.spotify.com', 
      description: 'Listen to music, playlists, and podcasts.' 
    },
    { title: 'Pinterest', 
      url: 'https://www.pinterest.com', 
      description: 'Discover and save creative ideas.' 
    },
    { title: 'Discord', 
      url: 'https://www.discord.com', 
      description: 'Chat with friends and communities online.' 
    }
  ];

  filtered: Website[] = [];

  ngOnChanges() {
    this.filterWebsites();
  }

  filterWebsites() {
    const query = this.searchQuery.toLowerCase().trim();
    if (!query) {
      this.filtered = [];
      return;
    }

    this.filtered = this.websites.filter(site =>
      site.title.toLowerCase().includes(query) ||
      site.description.toLowerCase().includes(query)
    );
  }
}
