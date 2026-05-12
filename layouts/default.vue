<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="content-shell">
      <MobileHeader />
      <AppHeader />
      <slot />
    </main>
    <CartDrawer />
    <ShopToast />
  </div>
</template>
