<template>
  <div class="sidebar-wrapper">
    <nav id="sidebar" class="sidebar sidebar-theme ai-video-extract" aria-label="Main Sidebar">
      <!-- Logo Section -->
      <div class="navbar-nav theme-brand flex-row text-center p-4">
        <div class="nav-logo position-relative">
          <router-link to="/" class="nav-link d-flex align-items-center">
            <div class="icon-circle-sdbar me-2">
              <img src="/assets/svgs/logo.svg" alt="Logo">
            </div>
            <h4 class="text-dark fw-bold mb-0">Cooza.ai</h4>
          </router-link>
          
          <!-- Cross Button for Mobile -->
          <button 
            class="btn-close position-absolute" 
            style="top: -4px; right: -80px;" 
            aria-label="Close" 
            @click="hideSidebar"
          ></button>
        </div>
      </div>

      <!-- Main Menu Section -->
      <div class="sidebar-scrollable scrollbox" id="main-menu-section">
        <!-- New Request Button -->
        <div id="new-request" class="new-request mt-3 text-center">
          <router-link to="/" class="text-decoration-none">
            <button class="custom-btn d-flex align-items-center" style="color: #5454ff">
              <img src="/assets/img/add.png" alt="Add Icon" width="24" height="24" class="custom-icon me-2">
              New Request
            </button>
          </router-link>
        </div>

        <!-- Threads Container -->
        <ul class="nav flex-column list-group" id="threadsContainer">
          <template v-for="(threads, category) in threadCategories" :key="category">
            <div class="breadcrumbs" v-if="threads.length > 0">
              <li class="breadcrumbs list-group-item text-muted border-0">{{ formatStringForHeader(category) }}</li>
            </div>
            <li 
              v-for="thread in threads" 
              :key="thread.thread_id"
              class="menu list-group-item d-flex align-items-center border-0 position-relative"
              :class="thread.activeThread"
              :data-id="thread.thread_id"
            >
              <router-link 
                :to="thread.activeThread === 'makeActive' ? '#' : `/result?tid=${thread.thread_id}`"
                class="text-decoration-none d-flex flex-grow-1 align-items-center"
                data-bs-toggle="tooltip"
                data-bs-placement="bottom"
              >
                <img src="/assets/svgs/f5.svg" style="cursor:pointer;" class="me-2 nav-favicon" alt="nav-favicon">
                <span class="text-truncate">{{ thread.title }}</span>
              </router-link>
              
              <div class="dropdown ms-auto">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  fill="currentColor"
                  class="dots-svg bi bi-three-dots dropdown-toggle" 
                  viewBox="0 0 16 16"
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3" />
                </svg>
                <ul class="dropdown-menu dropdown-menu-start" style="background-color: #5454ff!important">
                  <li><a class="dropdown-item click-edit-btn-fn" :data-id="thread.thread_id" @click="editThread(thread.thread_id)">Edit</a></li>
                  <li><a class="dropdown-item click-delete-btn-fn" :data-id="thread.thread_id" data-entity="thread" data-url="/thread-setting" @click="deleteThread(thread.thread_id)">Delete</a></li>
                  <li><a class="dropdown-item" href="#">Share</a></li>
                </ul>
              </div>
            </li>
          </template>
        </ul>
      </div>

      <!-- Bottom Fixed Menu -->
      <div class="bottom-fixed">
        <ul class="nav flex-column list-group list-group-flush">
          <li class="menu list-group-item d-flex align-items-center border-0">
            <a href="#" class="text-decoration-none" data-bs-toggle="modal" data-bs-target="#inviteModal" @click="openInviteModal">
              <img src="/assets/svgs/f7.svg" style="cursor:pointer;" class="me-2 nav-favicon" alt="nav-favicon">
              <span>Invite</span>
            </a>
          </li>
          <li class="menu list-group-item d-flex align-items-center border-0">
            <a href="#" class="text-decoration-none" id="setting-btn-fn" @click="openSettings">
              <img src="/assets/svgs/f6.svg" style="cursor:pointer;" class="me-2 nav-favicon" alt="nav-favicon">
              <span>Settings</span>
            </a>
          </li>
          <li class="menu list-group-item d-flex align-items-center border-0">
            <a href="#" class="text-decoration-none" data-bs-toggle="modal" data-bs-target="#helpModal" @click="openHelpModal">
              <img src="/assets/svgs/f8.svg" style="cursor:pointer;" class="me-2 nav-favicon" alt="nav-favicon">
              <span>Help</span>
            </a>
          </li>
          <li class="menu list-group-item d-flex align-items-center border-0">
            <a href="#" class="text-decoration-none" data-bs-toggle="modal" data-bs-target="#policyModal" @click="openPolicyModal">
              <img src="/assets/svgs/f6.svg" style="cursor:pointer;" class="me-2 nav-favicon" alt="nav-favicon">
              <span>Ai policy</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  data() {
    return {
      threadCategories: {
        recent_threads: [
          {
            thread_id: 1,
            title: 'Sample Video Analysis',
            activeThread: 'makeActive'
          },
          {
            thread_id: 2,
            title: 'Marketing Video Review',
            activeThread: ''
          }
        ],
        archived_threads: [
          {
            thread_id: 3,
            title: 'Old Project Analysis',
            activeThread: ''
          }
        ]
      },
      fieldNamesProfile: {
        "firstName": {
          regex: /^[A-Za-z]+(?: [A-Za-z]+)?$/,
          errorMsg: "Invalid first name"
        },
        "lastName": {
          regex: /^[A-Za-z]+(?: [A-Za-z]+)?$/,
          errorMsg: "Invalid last name"
        },
        "email": {
          regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          errorMsg: "Invalid email"
        },
        "phone": {
          regex: /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/,
          errorMsg: "Invalid phone Number"
        },
        "password": {
          regex: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          errorMsg: {
            length: "8 characters long",
            letter: "one letter",
            digit: "one digit",
            special: "one special character @$!%*?&"
          }
        },
        "confirmPassword": {
          regex: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          errorMsg: "Password and confirm password doesn't match"
        }
      }
    }
  },
  mounted() {
    this.fetchThreads()
    this.setupSidebarVisibility()
  },
  methods: {
    hideSidebar() {
      const sidebarwrapper = document.querySelector('.sidebar-wrapper')
      if (sidebarwrapper) {
        sidebarwrapper.style.display = 'none'
      }

      const fixedbottom = document.querySelector('.bottom-fixed')
      if (fixedbottom) {
        fixedbottom.style.setProperty('display', 'none', 'important')
      }
      
      this.$emit('hide-sidebar')
    },
    
    formatStringForHeader(str) {
      return str
        .replace(/_/g, " ") // Replace underscores with spaces
        .replace(/\b\w/g, function(char) {
          // Capitalize the first letter of each word
          return char.toUpperCase()
        })
    },
    
    async fetchThreads() {
      try {
        // TODO: Replace with actual API call
        // const response = await fetch('/api/fetch-all-threads')
        // const data = await response.json()
        // this.threadCategories = data.data.threads
        
        console.log('Fetching threads...')
      } catch (error) {
        console.error('Error fetching threads:', error)
      }
    },
    
    editThread(threadId) {
      console.log('Edit thread:', threadId)
      this.$emit('edit-thread', threadId)
    },
    
    deleteThread(threadId) {
      console.log('Delete thread:', threadId)
      this.$emit('delete-thread', threadId)
    },
    
    openInviteModal() {
      console.log('Open invite modal')
      this.$emit('open-invite-modal')
    },
    
    openSettings() {
      console.log('Open settings')
      this.$emit('open-settings')
    },
    
    openHelpModal() {
      console.log('Open help modal')
      this.$emit('open-help-modal')
    },
    
    openPolicyModal() {
      console.log('Open policy modal')
      this.$emit('open-policy-modal')
    },
    
    setupSidebarVisibility() {
      // Setup observer for sidebar visibility
      const sidebarWrapper = document.querySelector('.sidebar-wrapper')
      const bottomFixed = document.querySelector('.bottom-fixed')
      const navLogo = document.querySelector('.nav-logo')

      if (sidebarWrapper) {
        const observer = new MutationObserver(() => {
          this.toggleVisibility(bottomFixed)
          this.toggleVisibility(navLogo)
        })

        observer.observe(sidebarWrapper, { 
          attributes: true, 
          attributeFilter: ['style', 'class'] 
        })
      }
    },
    
    toggleVisibility(element) {
      if (!element) return
      const sidebarWrapper = document.querySelector('.sidebar-wrapper')
      if (sidebarWrapper && window.getComputedStyle(sidebarWrapper).display === "block") {
        element.style.setProperty('display', 'block', 'important')
      } else {
        element.style.setProperty('display', 'none', 'important')
      }
    },
    
    updateThreadNameAfterSubmission(id, name) {
      // TODO: Implement thread name update
      console.log('Update thread name:', id, name)
    }
  }
}
</script>

<style scoped>
.sidebar-wrapper {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  z-index: 1000;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  width: 280px;
  transition: transform 0.3s ease;
}

.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.theme-brand {
  border-bottom: 1px solid #e5e7eb;
  padding: 20px 16px;
}

.nav-logo {
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-link {
  text-decoration: none;
  color: inherit;
}

.icon-circle-sdbar {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-circle-sdbar img {
  width: 32px;
  height: 32px;
}

.btn-close {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #6b7280;
  transition: color 0.2s;
}

.btn-close:hover {
  color: #374151;
}

.sidebar-scrollable {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.new-request {
  margin-bottom: 24px;
}

.custom-btn {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  cursor: pointer;
  width: 100%;
  justify-content: center;
}

.custom-btn:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

.custom-icon {
  width: 20px;
  height: 20px;
}

.breadcrumbs {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 16px 0 8px 0;
  padding: 8px 0;
}

.menu {
  padding: 8px 12px;
  margin: 2px 0;
  border-radius: 6px;
  transition: all 0.2s;
}

.menu:hover {
  background: #f3f4f6;
}

.menu.makeActive {
  background: #5454ff;
  color: white;
}

.menu.makeActive a {
  color: white;
}

.menu.makeActive .dots-svg {
  color: white;
}

.nav-favicon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.dropdown {
  position: relative;
}

.dots-svg {
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.dots-svg:hover {
  background: rgba(0, 0, 0, 0.1);
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: 100%;
  min-width: 120px;
  padding: 8px 0;
  margin: 4px 0 0 0;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.dropdown-item {
  display: block;
  padding: 8px 16px;
  color: white;
  text-decoration: none;
  font-size: 14px;
  transition: background-color 0.2s;
  cursor: pointer;
}

.dropdown-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.bottom-fixed {
  border-top: 1px solid #e5e7eb;
  padding: 16px;
  background: #f9fafb;
}

.bottom-fixed .menu {
  padding: 12px 16px;
  margin: 4px 0;
  border-radius: 8px;
  transition: all 0.2s;
}

.bottom-fixed .menu:hover {
  background: #e5e7eb;
}

.bottom-fixed .menu a {
  display: flex;
  align-items: center;
  color: #374151;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.bottom-fixed .menu:hover a {
  color: #1f2937;
}

/* Bootstrap overrides */
.list-group-item {
  border: none;
  background: transparent;
}

.nav {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar-wrapper {
    transform: translateX(-100%);
  }
  
  .sidebar-wrapper.mobile-open {
    transform: translateX(0);
  }
}
</style>
