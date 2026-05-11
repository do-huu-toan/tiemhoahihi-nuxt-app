import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Descriptions,
  Drawer,
  Empty,
  Form,
  Input,
  Pagination,
  Radio,
  Segmented,
  Space,
  Statistic,
  Tabs,
  Tag
} from 'ant-design-vue'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp
    .use(Alert)
    .use(Avatar)
    .use(Badge)
    .use(Breadcrumb)
    .use(Button)
    .use(Card)
    .use(Descriptions)
    .use(Drawer)
    .use(Empty)
    .use(Form)
    .use(Input)
    .use(Pagination)
    .use(Radio)
    .use(Segmented)
    .use(Space)
    .use(Statistic)
    .use(Tabs)
    .use(Tag)
})
