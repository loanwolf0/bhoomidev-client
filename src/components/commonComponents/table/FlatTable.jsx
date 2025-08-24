// import { useEffect, useRef, useState } from "react";
// import InfiniteScroll from "react-infinite-scroll-component";
// import ListSkeleton from "../loader/skeleton/ListSkeleton";
// import PaginationSkeleton from '../loader/skeleton/PaginationSkeleton'
// import Nodata from "../NoData";
// import message from "../../../constants/message.constant";

// const FlatTable = ({
//     className = 'height-md',
//     list = [],
//     itemKey = (item) => item.key,
//     columns = [],
//     renderRow = () => <></>,
//     message="No Data Found",
    
//     // pagination
//     hasMore = false,
//     loader = false,
//     scrollLoader = false,
//     next = () => { },

//     // sort
//     onSort = () => { },
// }) => {

//     const scrollableTarget = useRef('scroll-' + new Date().getTime())

//     const [tableColumns, setTableColumns] = useState([])

//     const [sortColumn, setSortColumn] = useState(null)
//     const [sortOrder, setSortOrder] = useState(null)

//     useEffect(() => {
//         setTableColumns(columns)
//     }, [columns])

//     const handleSort = (column) => {
//         if (!column.canSort) return

//         const _sortOrder = (sortColumn === column.id && sortOrder === 1) ? -1 : 1

//         setSortColumn(column.id)
//         setSortOrder(_sortOrder)
//         onSort({ sortColumn: column.id, sortOrder: _sortOrder })
//     }

//     return (
//         <div className={`cstm-table fu-flat-table fu-scroll-body p-0 ${className}`} id={scrollableTarget.current}>
//             <InfiniteScroll dataLength={list.length} hasMore={hasMore} next={next} scrollableTarget={scrollableTarget.current}>
//                 <table className="w-100">
//                     <thead className="fu-table-head">
//                         <tr className='fu-head-row'>
//                             {tableColumns.map((column) => (
//                                 <th className={`${column.canSort ? 'cursor-pointer' : ''} ${column.className ?? ''}`} key={column.id} onClick={() => handleSort(column)}>
//                                     {column.name}
//                                     {column.canSort &&
//                                         <span className='header-sort'>
//                                             <i className={`ph ph-arrow-up ${(sortColumn === column.id && sortOrder === 1) ? 'active' : ''}`}></i>
//                                             <i className={`ph ph-arrow-down ${(sortColumn === column.id && sortOrder === -1) ? 'active' : ''}`}></i>
//                                         </span>
//                                     }
//                                 </th>
//                             ))}
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {loader
//                             ? <tr><td colSpan={tableColumns.length}><ListSkeleton className="fu-scroll-body height-cstm-table" isLoading={loader} /></td></tr>
//                             : <>
//                                 {list.length
//                                     ? list.map((item, index) => (<tr className="fu-body-row" key={itemKey(item)}>{renderRow(item, index)}</tr>))
//                                     : <tr><td colSpan={tableColumns.length} className={`fu-scroll-body ${className === 'height-sm' ? 'height-xs' : 'height-sm'}`}><Nodata  message={message}/></td></tr>
//                                 }
//                             </>
//                         }
//                         {scrollLoader && <tr><td colSpan={tableColumns.length}><PaginationSkeleton /></td></tr>}
//                     </tbody>
//                 </table>
//             </InfiniteScroll>
//         </div>
//     )
// }

// export default FlatTable;





import { useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import {
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    Paper,
    Typography,
    Box,
    IconButton,
} from '@mui/material';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';

import ListSkeleton from "../loader/skeleton/ListSkeleton";
import PaginationSkeleton from '../loader/skeleton/PaginationSkeleton';
import Nodata from "../NoData";

const FlatTable = ({
    className = 'height-md',
    list = [],
    itemKey = (item) => item.key,
    columns = [],
    renderRow = () => <></>,
    message = "No Data Found",

    // pagination
    hasMore = false,
    loader = false,
    scrollLoader = false,
    next = () => { },

    // sort
    onSort = () => { },
}) => {
    const scrollableTarget = useRef('scroll-' + new Date().getTime());

    const [tableColumns, setTableColumns] = useState([]);
    const [sortColumn, setSortColumn] = useState(null);
    const [sortOrder, setSortOrder] = useState(null);

    useEffect(() => {
        setTableColumns(columns);
    }, [columns]);

    const handleSort = (column) => {
        if (!column.canSort) return;

        const _sortOrder = (sortColumn === column.id && sortOrder === 1) ? -1 : 1;

        setSortColumn(column.id);
        setSortOrder(_sortOrder);
        onSort({ sortColumn: column.id, sortOrder: _sortOrder });
    };

    return (
        <Box className={`fu-flat-table ${className}`} id={scrollableTarget.current}>
            <TableContainer component={Paper} className="fu-scroll-body" id={scrollableTarget.current}>
                <InfiniteScroll
                    dataLength={list.length}
                    hasMore={hasMore}
                    next={next}
                    scrollableTarget={scrollableTarget.current}
                >
                    <Table stickyHeader size="small">
                        <TableHead>
                            <TableRow>
                                {tableColumns.map((column) => (
                                    <TableCell
                                        key={column.id}
                                        onClick={() => handleSort(column)}
                                        style={{ cursor: column.canSort ? 'pointer' : 'default' }}
                                        className={column.className}
                                    >
                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                            <span>{column.name}</span>
                                            {column.canSort && (
                                                <Box display="flex" flexDirection="column" ml={1}>
                                                    <ArrowUpward fontSize="small" color={(sortColumn === column.id && sortOrder === 1) ? 'primary' : 'disabled'} />
                                                    <ArrowDownward fontSize="small" color={(sortColumn === column.id && sortOrder === -1) ? 'primary' : 'disabled'} />
                                                </Box>
                                            )}
                                        </Box>
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loader ? (
                                <TableRow>
                                    <TableCell colSpan={tableColumns.length}>
                                        <ListSkeleton className="height-cstm-table" isLoading={loader} />
                                    </TableCell>
                                </TableRow>
                            ) : list.length > 0 ? (
                                list.map((item, index) => (
                                    <TableRow key={itemKey(item)} className="fu-body-row">
                                        {renderRow(item, index)}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={tableColumns.length}>
                                        <Box py={3}>
                                            <Nodata message={message} />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}
                            {scrollLoader && (
                                <TableRow>
                                    <TableCell colSpan={tableColumns.length}>
                                        <PaginationSkeleton />
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </InfiniteScroll>
            </TableContainer>
        </Box>
    );
};

export default FlatTable;
