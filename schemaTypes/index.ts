import {
  callToAction,
  contentSection,
  downloadFile,
  heroSlide,
  imageWithAlt,
  projectReference,
  projectService,
  seo,
  socialLink,
  technicalDetail,
} from './objects'
import {category} from './category'
import {landingPage} from './landingPage'
import {lead} from './lead'
import {product} from './product'
import {siteSettings} from './siteSettings'
import {staticPage} from './staticPage'

export const schemaTypes = [
  seo,
  imageWithAlt,
  callToAction,
  heroSlide,
  contentSection,
  projectService,
  projectReference,
  technicalDetail,
  downloadFile,
  socialLink,
  siteSettings,
  landingPage,
  category,
  product,
  staticPage,
  lead,
]
