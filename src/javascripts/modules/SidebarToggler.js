var PurpleMine = PurpleMine || {} // eslint-disable-line no-use-before-define

PurpleMine.SidebarToggler = (function () {
  'use strict'

  var instance
  var translations = {
    en: {
      toggler: 'Toggle sidebar'
    },
    ro: {
      toggler: 'Deschide/închide bara laterală'
    },
    fr: {
      toggler: 'Basculer la barre latérale'
    },
    pl: {
      toggler: 'Pokaż/ukryj panel boczny'
    },
    ja: {
      toggler: 'サイドバーの切り替え'
    }
  }

  function SidebarToggler () {
    if (instance) {
      return instance
    }

    instance = this

    this.sidebarVisible = true
    this.sidebarHiding = null
    this.$toggler = null
    this.$header = $('#header')
    this.$main = $('#main')
    this.$sidebar = $('#sidebar')
    this.lang = document.documentElement.lang

    if (typeof translations[this.lang] === 'undefined') {
      this.lang = 'en'
    }

    this._ = translations[this.lang]

    handleSidebar()
    bindKeyHandler()
    bindResizeHandler()
  }

  // Redmine shows the flyout menu toggle only on narrow screens, so its
  // visibility tells us whether the sidebar has been relocated into the
  // flyout menu (see Redmine's responsive.js).
  function isMobile () {
    return $('.js-flyout-menu-toggle-button').is(':visible')
  }

  function handleSidebar () {
    if (window.localStorage) {
      instance.sidebarVisible =
        localStorage.getItem('PurpleMine:sidebarHidden') === null
    }

    if (
      instance.$sidebar.length === 0 ||
      instance.$main.hasClass('nosidebar')
    ) {
      removeButton()

      return
    }

    if (isMobile()) {
      // On mobile the sidebar content is moved into the flyout menu, so there
      // is nothing left for the toggler to collapse.
      removeButton()

      return
    }

    buildButton()

    if (instance.sidebarVisible === false) {
      instance.hideSidebar(true)
    }
  }

  function bindResizeHandler () {
    var mobile = isMobile()

    $(window).resize(function () {
      var current = isMobile()

      if (current === mobile) {
        return
      }

      mobile = current
      handleSidebar()
    })
  }

  function bindKeyHandler () {
    var body = document.getElementsByTagName('body')[0]

    window.addEventListener('keydown', function (event) {
      if (
        instance.$toggler &&
        body === event.target &&
        event.keyCode === 83 && // "s"
        event.ctrlKey === false &&
        event.altKey === false &&
        event.shiftKey === false
      ) {
        instance.toggleSidebar()
      }
    })
  }

  function buildButton () {
    if (instance.$toggler) {
      return
    }

    var togglerClass = 'sidebar-toggler'

    var togglerHtml = '<a href="javascript:;" class="' +
      togglerClass +
      '" title="' +
      instance._.toggler +
      '"></a>'
    instance.$toggler = $(togglerHtml)

    instance.$header.append(instance.$toggler)
    instance.$toggler.on('click', instance.toggleSidebar)
  }

  function removeButton () {
    if (instance.$toggler) {
      instance.$toggler.remove()
      instance.$toggler = null
    }
  }

  SidebarToggler.prototype.toggleSidebar = function () {
    if (instance.sidebarVisible) {
      instance.hideSidebar()
    } else {
      instance.showSidebar()
    }
  }

  SidebarToggler.prototype.hideSidebar = function (immediate) {
    if (immediate === true) {
      this.$sidebar.addClass('sidebar-hiding sidebar-hidden')
    } else {
      this.$sidebar.addClass('sidebar-hiding')
      this.sidebarHiding = setTimeout(function sidebarTimeout () {
        instance.$sidebar.addClass('sidebar-hidden')
      }, 500)
    }

    if (this.$toggler) {
      this.$toggler.addClass('sidebar-hidden')
    }
    this.sidebarVisible = false

    if (window.localStorage) {
      localStorage.setItem('PurpleMine:sidebarHidden', 'x')
    }
  }

  SidebarToggler.prototype.showSidebar = function () {
    clearTimeout(this.sidebarHiding)

    instance.$sidebar.removeClass('sidebar-hidden')
    setTimeout(function sidebarTimeout () {
      instance.$sidebar.removeClass('sidebar-hiding')
    }, 50)

    if (instance.$toggler) {
      instance.$toggler.removeClass('sidebar-hidden')
    }
    this.sidebarVisible = true

    if (window.localStorage) {
      localStorage.removeItem('PurpleMine:sidebarHidden')
    }
  }

  return SidebarToggler
}())
