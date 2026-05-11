<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="content-shell">
      <AppHeader />
      <slot />
    </main>
    <CartDrawer />
    <ShopToast />
  </div>
</template>
