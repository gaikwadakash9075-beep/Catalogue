import { NavItem } from '../Models/NavItemModel/nav-item.model';

export let menu: NavItem[] = [
    {
        displayName: 'Profile',
        iconName: 'person',
        route: 'profile',
        status: false
    },
    {
        displayName: 'Home',
        iconName: 'home',
        route: '/',
        status: false
    },
    {
        displayName: 'Dashboard',
        iconName: 'dashboard',
        route: 'dashboard',
        status: false
    },
    {
        displayName: 'Users',
        iconName: 'group',
        route: 'users',
        status: false
    },
    {
        displayName: 'Access Control',
        iconName: 'folder',
        children: [
            {
                displayName: 'Roles',
                iconName: 'group_add',
                route: 'roles',
                status: false
            }
        ]
    },
    // {
    //     displayName: 'Products',
    //     iconName: 'folder',
    //     children: [
    //         {
    //             displayName: 'Air Filtration',
    //             iconName: 'filter_list',
    //             route: 'air-Filtration',
    //             status: false
    //         },
    //         {
    //             displayName: 'Liquid Filtration',
    //             iconName: 'filter_list',
    //             route: 'liquid-Filtration',
    //             status: false
    //         }
    //     ]
    // },
    {
        displayName: 'Master',
        iconName: 'folder',
        children: [
            {
                displayName: 'Part Details',
                iconName: 'description',
                route: 'part-info',
                status: false
            },
            {
                displayName: 'Cross Reference',
                iconName: 'link',
                route: 'crossreference',
                status: false
            },
            {
                displayName: 'Equipment',
                iconName: 'precision_manufacturing',
                route: 'equipment',
                status: false
            },
            {
                displayName: 'Related Part',
                iconName: 'device_hub',
                route: 'relatedpart',
                status: false
            }
        ]
    },
    {
        displayName: 'Bulk Upload',
        iconName: 'folder',
        children: [
            {
                displayName: 'Part Details',
                iconName: 'cloud_upload',
                route: 'bulk-UploadProductDetails',
                status: false
            },
            {
                displayName: 'Cross Reference',
                iconName: 'compare_arrows',
                route: 'bulk-UploadCrossRef',
                status: false
            },
            {
                displayName: 'Equipment',
                iconName: 'build',
                route: 'bulk-UploadEquipment',
                status: false
            },
            {
                displayName: 'Related Part',
                iconName: 'call_split',
                route: 'bulk-UploadRelatedPart',
                status: false
            }
        ]
    },
    {
        displayName: 'About-Us',
        iconName: 'business',
        route: 'about-Us',
        status: false
    },
    {
        displayName: 'Contact-Us',
        iconName: 'perm_phone_msg',
        route: 'contact-Us',
        status: false
    },
];
