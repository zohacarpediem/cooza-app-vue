<template>
  <div class="video-extractor-layout">
    <!-- Sidebar -->
    <Sidebar :class="{ 'mobile-open': isMobileMenuOpen }" />
    
    <!-- Main Content Area -->
    <div class="main-layout">
      <!-- Header -->
      <Header @toggle-sidebar="toggleMobileMenu" />
      
      <!-- Video Extractor Content -->
      <main class="video-extractor-content">
        <div class="video-extractor">
          <div class="page-header">
            <h1>Video Extractor</h1>
            <p>Extract and manage videos from various sources</p>
          </div>
          
          <div class="extraction-form">
            <div class="form-group">
              <label for="video-url">Video URL</label>
              <input 
                type="url" 
                id="video-url" 
                v-model="videoUrl" 
                placeholder="Enter video URL (YouTube, Vimeo, etc.)"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label for="quality">Quality</label>
              <select id="quality" v-model="selectedQuality" class="form-select">
                <option value="720p">720p HD</option>
                <option value="1080p">1080p Full HD</option>
                <option value="4k">4K Ultra HD</option>
                <option value="auto">Auto (Best Available)</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="format">Format</label>
              <select id="format" v-model="selectedFormat" class="form-select">
                <option value="mp4">MP4</option>
                <option value="avi">AVI</option>
                <option value="mov">MOV</option>
                <option value="mkv">MKV</option>
              </select>
            </div>
            
            <button @click="extractVideo" class="extract-btn" :disabled="!videoUrl">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23 7L16 12L23 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
              </svg>
              Extract Video
            </button>
          </div>

          <div class="video-list">
            <h2>Recent Extractions</h2>
            <div class="video-grid">
              <div class="video-item" v-for="video in videos" :key="video.id">
                <div class="video-thumbnail">
                  <img :src="video.thumbnail" :alt="video.title" />
                  <div class="video-overlay">
                    <button class="play-btn">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="video-info">
                  <h3>{{ video.title }}</h3>
                  <p>{{ video.description }}</p>
                  <div class="video-meta">
                    <span class="duration">{{ video.duration }}</span>
                    <span class="quality">{{ video.quality }}</span>
                    <span class="format">{{ video.format }}</span>
                  </div>
                  <div class="video-actions">
                    <button class="action-btn download">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 15V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      Download
                    </button>
                    <button class="action-btn delete">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8 6V4A2 2 0 0 1 10 2H14A2 2 0 0 1 16 4V6M19 6V20A2 2 0 0 1 17 22H7A2 2 0 0 1 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue'
import Sidebar from '../components/Sidebar.vue'

export default {
  name: 'VideoExtractor',
  components: {
    Header,
    Sidebar
  },
  data() {
    return {
      isMobileMenuOpen: false,
      videoUrl: '',
      selectedQuality: 'auto',
      selectedFormat: 'mp4',
      videos: [
        {
          id: 1,
          title: 'Sample Video 1',
          description: 'This is a sample video description for testing purposes.',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+1',
          duration: '5:30',
          quality: '1080p',
          format: 'MP4'
        },
        {
          id: 2,
          title: 'Sample Video 2',
          description: 'Another sample video with different content and longer description.',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+2',
          duration: '12:45',
          quality: '720p',
          format: 'MP4'
        },
        {
          id: 3,
          title: 'Sample Video 3',
          description: 'Third sample video for demonstration of the video extractor functionality.',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+3',
          duration: '8:15',
          quality: '4K',
          format: 'MKV'
        }
      ]
    }
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    extractVideo() {
      if (!this.videoUrl) return
      
      // Simulate video extraction
      console.log('Extracting video:', {
        url: this.videoUrl,
        quality: this.selectedQuality,
        format: this.selectedFormat
      })
      
      // Add new video to list
      const newVideo = {
        id: this.videos.length + 1,
        title: `Extracted Video ${this.videos.length + 1}`,
        description: `Video extracted from ${this.videoUrl}`,
        thumbnail: 'https://via.placeholder.com/320x180?text=New+Video',
        duration: '3:45',
        quality: this.selectedQuality,
        format: this.selectedFormat.toUpperCase()
      }
      
      this.videos.unshift(newVideo)
      this.videoUrl = ''
      
      // Show success message
      alert('Video extraction completed successfully!')
    }
  }
}
</script>

<style scoped>
.video-extractor-layout {
  display: flex;
  min-height: 100vh;
}

.main-layout {
  flex: 1;
  margin-left: 280px;
  display: flex;
  flex-direction: column;
  transition: margin-left 0.3s ease;
}

.video-extractor-content {
  flex: 1;
  padding: 24px;
  background: #f9fafb;
  min-height: calc(100vh - 64px);
}

.video-extractor {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.page-header p {
  color: #6b7280;
  font-size: 16px;
}

.extraction-form {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  margin-bottom: 32px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
}

.form-input,
.form-select {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  background: #ffffff;
  transition: all 0.2s;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.extract-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
}

.extract-btn:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-1px);
}

.extract-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.video-list h2 {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 20px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.video-item {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s;
}

.video-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.video-thumbnail {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.video-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
}

.video-item:hover .video-overlay {
  opacity: 1;
}

.play-btn {
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.play-btn:hover {
  background: white;
  transform: scale(1.1);
}

.video-info {
  padding: 16px;
}

.video-info h3 {
  margin: 0 0 8px 0;
  color: #1f2937;
  font-size: 16px;
  font-weight: 600;
}

.video-info p {
  margin: 0 0 12px 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.4;
}

.video-meta {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.video-meta span {
  background: #f3f4f6;
  color: #374151;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.video-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.2s;
}

.action-btn.download {
  background: #10b981;
  color: white;
}

.action-btn.download:hover {
  background: #059669;
}

.action-btn.delete {
  background: #ef4444;
  color: white;
}

.action-btn.delete:hover {
  background: #dc2626;
}

@media (max-width: 768px) {
  .main-layout {
    margin-left: 0;
  }
  
  .video-grid {
    grid-template-columns: 1fr;
  }
  
  .extraction-form {
    padding: 16px;
  }
}
</style>
