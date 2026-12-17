import * as React from "react"
import { IconWrapper } from "../../../components/icon-wrapper"
const SvgSubframeBorderWidth = React.forwardRef(function SvgSubframeBorderWidth(
  props: React.HTMLAttributes<HTMLSpanElement>,
  ref: React.Ref<HTMLSpanElement>,
) {
  return (
    <IconWrapper ref={ref} {...props}>
      {
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4.005 4L20.005 4"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 8H5C4.44772 8 4 8.44772 4 9V10C4 10.5523 4.44772 11 5 11H19C19.5523 11 20 10.5523 20 10V9C20 8.44772 19.5523 8 19 8Z"
            stroke="currentColor"
            strokeWidth={2}
          />
          <path
            d="M19 15H5C4.44772 15 4 15.4477 4 16V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V16C20 15.4477 19.5523 15 19 15Z"
            stroke="currentColor"
            strokeWidth={2}
          />
        </svg>
      }
    </IconWrapper>
  )
})
export default SvgSubframeBorderWidth
